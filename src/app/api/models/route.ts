type FreeModel = {
  id: string;
  name: string;
  context: number | null;
};

// قائمة احتياطية تُستخدم فقط إذا تعذّر الوصول إلى OpenRouter
const FALLBACK_MODELS: FreeModel[] = [
  { id: "openrouter/free", name: "OpenRouter Free Router", context: 200000 },
  { id: "z-ai/glm-5.3:free", name: "GLM 5.3 (free)", context: 1048576 },
  { id: "google/gemma-4-31b-it:free", name: "Gemma 4 31B IT (free)", context: 262144 },
  { id: "nvidia/nemotron-3-ultra-550b-a55b:free", name: "Nemotron 3 Ultra (free)", context: 1000000 },
  { id: "prime-intellect/intellect-4:free", name: "Intellect 4 (free)", context: 1048576 },
];

export async function GET() {
  try {
    const res = await fetch("https://openrouter.ai/api/v1/models", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    if (!res.ok) throw new Error(`OpenRouter responded ${res.status}`);

    const data = (await res.json()) as {
      data?: Array<{
        id: string;
        name: string;
        context_length?: number;
        pricing?: { prompt?: string; completion?: string };
        architecture?: {
          input_modalities?: string[];
          output_modalities?: string[];
        };
      }>;
    };

    const models: FreeModel[] = (data.data ?? [])
      .filter(
        (m) =>
          m.pricing &&
          Number(m.pricing.prompt) === 0 &&
          Number(m.pricing.completion) === 0,
      )
      // نماذج المحادثة النصية فقط: نستبعد مولّدات الصوت/الصور
      .filter((m) => {
        const out = m.architecture?.output_modalities;
        if (!Array.isArray(out) || out.length === 0) return true;
        return (
          out.includes("text") &&
          !out.includes("audio") &&
          !out.includes("image")
        );
      })
      .map((m) => ({
        id: m.id,
        name: m.name,
        context: m.context_length ?? null,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    if (models.length === 0) throw new Error("No free models returned");

    return Response.json({ models, source: "openrouter" });
  } catch {
    return Response.json({ models: FALLBACK_MODELS, source: "fallback" });
  }
}
