"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
  AlertTriangle,
  Cloud,
  Download,
  ExternalLink,
  Image as ImageIcon,
  ImagePlus,
  KeyRound,
  Loader2,
  Palette,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
  WandSparkles,
  X,
} from "lucide-react";

const MAX_PROMPT = 2000;
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_INPUT_EDGE = 480;
const OUTPUT_LONG_EDGE = 1024;
const MIN_OUTPUT_EDGE = 256;
const OUTPUT_EDGE_STEP = 16;

const ALLOWED_UPLOAD_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/avif",
]);

const EXAMPLES = [
  {
    label: "مكتبة عربية",
    emoji: "📚",
    prompt:
      "A cozy Arabic-style library at night, warm lanterns, rain outside the window, cinematic lighting, 35mm photo",
  },
  {
    label: "روبوت لطيف",
    emoji: "🤖",
    prompt:
      "A cute orange robot cat sitting on a windowsill, soft morning light, shallow depth of field, photorealistic",
  },
  {
    label: "مدينة مستقبلية",
    emoji: "🌆",
    prompt:
      "A futuristic Arabic city at sunset, wind towers and glowing lanterns, warm golden light, ultra detailed digital art",
  },
  {
    label: "قهوة عربية",
    emoji: "☕",
    prompt:
      "A traditional Arabic coffee pot with dates on a wooden table, steam rising, warm window light, product photography",
  },
  {
    label: "طبيعة خيالية",
    emoji: "🏔️",
    prompt:
      "Floating islands with waterfalls above the clouds, fantasy landscape, soft golden hour, epic scale, highly detailed",
  },
] as const;

const EDIT_EXAMPLES = [
  {
    label: "ألوان مائية",
    emoji: "🎨",
    prompt:
      "Turn this image into a soft watercolor painting with pastel colors, keep the same composition and main subject.",
  },
  {
    label: "أنمي",
    emoji: "✨",
    prompt:
      "Redraw this image in a vibrant anime illustration style, keep the same subject, pose and composition.",
  },
  {
    label: "إضاءة ذهبية",
    emoji: "🌅",
    prompt:
      "Keep the same subject and composition, relight the scene with warm golden sunset light, cinematic photography.",
  },
  {
    label: "ثلاثي الأبعاد",
    emoji: "🧊",
    prompt:
      "Turn this image into a polished 3D render with soft studio lighting, keep the same subject and composition.",
  },
  {
    label: "خلفية شتوية",
    emoji: "❄️",
    prompt:
      "Keep the main subject unchanged and place it in a cozy snowy winter scene with soft falling snow.",
  },
] as const;

const STYLES = [
  { id: "none", label: "بدون أسلوب", suffix: "" },
  {
    id: "photo",
    label: "واقعي",
    suffix: "photorealistic, natural lighting, sharp focus, high detail",
  },
  {
    id: "cinematic",
    label: "سينمائي",
    suffix: "cinematic composition, dramatic lighting, film grain, 35mm lens",
  },
  {
    id: "anime",
    label: "أنمي",
    suffix: "anime style, vibrant colors, clean line art, illustrated",
  },
  {
    id: "3d",
    label: "ثلاثي الأبعاد",
    suffix: "3D render, soft studio lighting, octane render, high detail",
  },
  {
    id: "art",
    label: "فن رقمي",
    suffix: "digital painting, rich colors, concept art, highly detailed",
  },
] as const;

type StyleId = (typeof STYLES)[number]["id"];

const STEP_OPTIONS = [
  { value: 4, hint: "سريع — موصى به" },
  { value: 6, hint: "توازن" },
  { value: 8, hint: "أبطأ — تفاصيل أكثر" },
] as const;

type ErrorCode =
  | "MISSING_KEY"
  | "RATE_LIMIT"
  | "TIMEOUT"
  | "BAD_REQUEST"
  | "UPSTREAM"
  | "NETWORK";

const ERROR_COPY: Record<
  Exclude<ErrorCode, "MISSING_KEY">,
  { title: string; text: string }
> = {
  RATE_LIMIT: {
    title: "انتهت الحصة المجانية لهذا اليوم",
    text: "استهلك الموقع حصة Cloudflare المجانية لهذا اليوم (10,000 Neurons). تتجدد الحصة يومياً عند الساعة 00:00 UTC — جرّب غداً، أو ولّد الصور محلياً بلا حدود عبر دليل التشغيل أسفل الصفحة.",
  },
  TIMEOUT: {
    title: "استغرق التوليد وقتاً أطول من المتوقع",
    text: "لم يصل رد Cloudflare خلال المهلة المحددة. أعد المحاولة، أو اختر 4 خطوات لتوليد أسرع عند التوليد من وصف فقط.",
  },
  BAD_REQUEST: {
    title: "بيانات الطلب غير صالحة",
    text: "تأكد أن الوصف بين حرف واحد و2000 حرف، وأن الصورة المرفوعة صالحة، وأن عدد الخطوات بين 1 و8 عند التوليد من وصف فقط.",
  },
  UPSTREAM: {
    title: "تعذر إنجاز الطلب الآن",
    text: "حدث خطأ من خدمة التوليد. أعد المحاولة بعد قليل، أو جرّب وصفاً أو صورة مختلفة.",
  },
  NETWORK: {
    title: "تعذر الاتصال بالخادم",
    text: "تحقق من اتصالك بالإنترنت ثم أعد المحاولة.",
  },
};

const NOTES = [
  {
    icon: Cloud,
    color: "text-sky-300",
    title: "مجاني بحدود يومية.",
    text: "التوليد والتعديل يعملان ضمن حصة Cloudflare المجانية (10,000 Neurons يومياً) دون بطاقة ائتمان.",
  },
  {
    icon: KeyRound,
    color: "text-emerald-300",
    title: "المفتاح على الخادم فقط.",
    text: "نداء Cloudflare يتم من الخادم؛ التوكن لا يصل إلى متصفحك أبداً.",
  },
  {
    icon: Upload,
    color: "text-cyan-300",
    title: "الصورة المرفوعة تُعالج عبر Cloudflare.",
    text: "تُصغَّر الصورة في متصفحك ثم تُرسل إلى Cloudflare Workers AI للتعديل؛ الموقع لا يحتفظ بها. تجنّب الصور شديدة الخصوصية.",
  },
  {
    icon: ShieldCheck,
    color: "text-amber-300",
    title: "صور ذكاء اصطناعي.",
    text: "قد تحمل الصور أخطاء — راجعها قبل الاستخدام، ولا تضع بيانات حساسة في الوصف أو الصورة.",
  },
] as const;

type PreparedReference = {
  dataUrl: string;
  name: string;
  inputWidth: number;
  inputHeight: number;
  outputWidth: number;
  outputHeight: number;
};

type GeneratedImage = {
  dataUrl: string;
  prompt: string;
  styleLabel: string;
  steps: number;
  ms: number;
  fileName: string;
  mode: "generate" | "edit";
};

type ImageApiResponse = {
  image?: unknown;
  error?: unknown;
  meta?: {
    model?: unknown;
    mode?: unknown;
    steps?: unknown;
    ms?: unknown;
  };
};

function computeOutputSize(width: number, height: number) {
  const ratio = Math.min(width, height) / Math.max(width, height);
  const scaledShort = Math.round((OUTPUT_LONG_EDGE * ratio) / OUTPUT_EDGE_STEP) * OUTPUT_EDGE_STEP;
  const short = Math.min(
    OUTPUT_LONG_EDGE,
    Math.max(MIN_OUTPUT_EDGE, scaledShort),
  );
  return width >= height
    ? { width: OUTPUT_LONG_EDGE, height: short }
    : { width: short, height: OUTPUT_LONG_EDGE };
}

async function decodeImageFile(file: File): Promise<{
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}> {
  if (typeof createImageBitmap === "function") {
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width > 0 && bitmap.height > 0) {
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          cleanup: () => bitmap.close(),
        };
      }
      bitmap.close();
    } catch {
      // Fall back to an <img> element below for browsers with partial support.
    }
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("decode-failed"));
      el.src = objectUrl;
    });
    return {
      source: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      cleanup: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

async function prepareReferenceImage(file: File): Promise<PreparedReference> {
  const decoded = await decodeImageFile(file);
  try {
    if (!decoded.width || !decoded.height) {
      throw new Error("empty-image");
    }

    const scale = Math.min(
      1,
      MAX_INPUT_EDGE / Math.max(decoded.width, decoded.height),
    );
    const inputWidth = Math.max(1, Math.round(decoded.width * scale));
    const inputHeight = Math.max(1, Math.round(decoded.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = inputWidth;
    canvas.height = inputHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas-unavailable");

    // الصور الشفافة (PNG/WebP) تُسطح على خلفية بيضاء قبل تحويلها إلى JPEG.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, inputWidth, inputHeight);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(decoded.source, 0, 0, inputWidth, inputHeight);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
    if (!dataUrl.startsWith("data:image/jpeg;base64,")) {
      throw new Error("encode-failed");
    }

    const output = computeOutputSize(inputWidth, inputHeight);
    return {
      dataUrl,
      name: file.name || "صورة",
      inputWidth,
      inputHeight,
      outputWidth: output.width,
      outputHeight: output.height,
    };
  } finally {
    decoded.cleanup();
  }
}

export default function ImageStudio() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [prompt, setPrompt] = useState("");
  const [styleId, setStyleId] = useState<StyleId>("none");
  const [steps, setSteps] = useState(4);
  const [reference, setReference] = useState<PreparedReference | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorCode | null>(null);
  const [result, setResult] = useState<GeneratedImage | null>(null);

  const style = STYLES.find((s) => s.id === styleId) ?? STYLES[0];
  const suffix = style.suffix ? `, ${style.suffix}` : "";
  const trimmed = prompt.trim();
  const finalLength =
    !trimmed || !suffix
      ? trimmed.length
      : Math.min(trimmed.length, MAX_PROMPT - suffix.length) + suffix.length;

  const uploadDisabled = loading || uploading;
  const examples: ReadonlyArray<{ label: string; emoji: string; prompt: string }> =
    reference ? EDIT_EXAMPLES : EXAMPLES;

  function openFilePicker() {
    if (uploadDisabled) return;
    fileInputRef.current?.click();
  }

  async function handleFile(file: File | null | undefined) {
    if (!file || uploadDisabled) return;
    setUploadError(null);

    const type = file.type.toLowerCase();
    if (type && !ALLOWED_UPLOAD_TYPES.has(type)) {
      setUploadError("صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WebP.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError("حجم الصورة كبير جداً (الحد الأقصى 15MB). اختر صورة أصغر.");
      return;
    }

    setUploading(true);
    try {
      const prepared = await prepareReferenceImage(file);
      setReference(prepared);
      setError(null);
    } catch {
      setUploadError(
        "تعذر قراءة هذه الصورة. جرّب صورة أخرى بصيغة JPG أو PNG أو WebP.",
      );
    } finally {
      setUploading(false);
    }
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    void handleFile(file);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragActive(false);
    if (uploadDisabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  }

  function removeReference() {
    if (uploadDisabled) return;
    setReference(null);
    setUploadError(null);
  }

  async function generate() {
    if (loading || uploading) return;
    const base = prompt.trim();
    if (!base) return;

    const requestMode: "generate" | "edit" = reference ? "edit" : "generate";
    const finalPrompt = suffix
      ? `${base.slice(0, MAX_PROMPT - suffix.length).trimEnd()}${suffix}`
      : base;

    const payload: {
      prompt: string;
      steps?: number;
      image?: string;
      width?: number;
      height?: number;
    } = { prompt: finalPrompt };

    if (reference) {
      payload.image = reference.dataUrl;
      payload.width = reference.outputWidth;
      payload.height = reference.outputHeight;
    } else {
      payload.steps = steps;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as ImageApiResponse | null;
      const code = typeof data?.error === "string" ? data.error : "";

      if (!res.ok) {
        if (
          code === "MISSING_KEY" ||
          code === "RATE_LIMIT" ||
          code === "TIMEOUT" ||
          code === "BAD_REQUEST"
        ) {
          setError(code);
        } else {
          setError("UPSTREAM");
        }
        return;
      }

      if (!data || typeof data.image !== "string" || !data.image) {
        setError("UPSTREAM");
        return;
      }

      const meta = data.meta;
      const metaMode = meta?.mode === "edit" || meta?.mode === "generate" ? meta.mode : null;
      const resultMode = metaMode ?? requestMode;
      setResult({
        dataUrl: data.image,
        prompt: finalPrompt,
        styleLabel: style.label,
        steps:
          typeof meta?.steps === "number"
            ? meta.steps
            : resultMode === "edit"
              ? 4
              : steps,
        ms: typeof meta?.ms === "number" ? meta.ms : 0,
        fileName: `ai-lab-flux-${resultMode === "edit" ? "edit" : "gen"}-${Date.now()}.jpg`,
        mode: resultMode,
      });
    } catch {
      setError("NETWORK");
    } finally {
      setLoading(false);
    }
  }

  const isAmber = error === "RATE_LIMIT" || error === "TIMEOUT";
  const copy = error && error !== "MISSING_KEY" ? ERROR_COPY[error] : null;

  return (
    <div className="card relative overflow-hidden p-5 sm:p-7">
      <div className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[100px]" />

      <div className="relative">
        {/* ===== رأس البطاقة ===== */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 text-white shadow-lg shadow-fuchsia-600/25">
              <WandSparkles size={20} />
            </span>
            <div>
              <h3 className="text-base font-extrabold">مولّد الصور الفوري</h3>
              <p className="text-[11px] text-slate-400">
                {reference
                  ? "FLUX.2 [klein] 4B لتعديل الصور عبر Cloudflare Workers AI"
                  : "FLUX.1 [schnell] عبر Cloudflare Workers AI"}
              </p>
            </div>
          </div>
          <span className="chip border-emerald-400/30 bg-emerald-500/10 text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            مباشر ومجاني
          </span>
        </div>

        {/* ===== الأخطاء ===== */}
        {error && (
          <div
            role="alert"
            className={`mb-6 rounded-2xl border p-4 sm:p-5 ${
              isAmber
                ? "border-amber-400/30 bg-amber-500/10"
                : "border-rose-400/30 bg-rose-500/10"
            }`}
          >
            {error === "MISSING_KEY" ? (
              <div className="flex items-start gap-3">
                <KeyRound size={20} className="mt-1 shrink-0 text-amber-300" />
                <div className="min-w-0 text-sm leading-8 text-amber-50/95">
                  <p className="font-bold">
                    مولّد الصور يحتاج إلى إعداد Cloudflare Workers AI
                  </p>
                  <p className="mt-1 text-[13px] leading-7 text-amber-100/85">
                    أضف المتغيرين التاليين إلى{" "}
                    <code
                      dir="ltr"
                      className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
                    >
                      .env.local
                    </code>{" "}
                    ثم أعد تشغيل الخادم (وفي Vercel: أضفهما في Environment
                    Variables ثم أعد النشر):
                  </p>
                  <pre
                    dir="ltr"
                    className="mt-2 overflow-x-auto rounded-xl border border-amber-400/20 bg-black/35 p-3 font-mono text-[11px] leading-6 text-amber-100"
                  >
                    {`CLOUDFLARE_ACCOUNT_ID=your-account-id\nCLOUDFLARE_API_TOKEN=your-workers-ai-token`}
                  </pre>
                  <p className="mt-2 text-xs leading-6 text-amber-100/75">
                    أنشئ التوكن من{" "}
                    <a
                      href="https://dash.cloudflare.com/?to=/:account/ai/workers-ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-amber-200 underline underline-offset-4 hover:text-white"
                    >
                      لوحة Workers AI
                      <ExternalLink size={11} />
                    </a>{" "}
                    — استخدم API Token بصلاحية Workers AI (يبدأ عادةً بـ{" "}
                    <code dir="ltr" className="font-mono">
                      cfut_
                    </code>
                    ) وليس Global API Key.
                  </p>
                </div>
              </div>
            ) : (
              copy && (
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    size={19}
                    className={`mt-1 shrink-0 ${
                      isAmber ? "text-amber-300" : "text-rose-300"
                    }`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold ${
                        isAmber ? "text-amber-50" : "text-rose-50"
                      }`}
                    >
                      {copy.title}
                    </p>
                    <p
                      className={`mt-1 text-[13px] leading-7 ${
                        isAmber ? "text-amber-100/85" : "text-rose-100/85"
                      }`}
                    >
                      {copy.text}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* ===== نموذج الإدخال ===== */}
          <div>
            {/* صورة مرجعية اختيارية */}
            <div className="mb-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="flex items-center gap-1.5 text-sm font-bold text-slate-100">
                  <ImagePlus size={15} className="text-cyan-300" />
                  صورة مرجعية
                  <span className="text-[11px] font-normal text-slate-500">
                    (اختياري)
                  </span>
                </span>
                <span className="text-[11px] text-slate-500">
                  {reference ? "وضع تعديل الصورة" : "وضع التوليد من الوصف"}
                </span>
              </div>

              <input
                ref={fileInputRef}
                id="image-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/bmp,image/avif"
                className="sr-only"
                tabIndex={-1}
                aria-label="اختيار صورة مرجعية"
                onChange={onFileChange}
                disabled={uploadDisabled}
              />

              {reference ? (
                <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/25 bg-cyan-500/[0.06] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={reference.dataUrl}
                    alt="معاينة الصورة المرجعية"
                    className="h-20 w-20 shrink-0 rounded-xl border border-white/10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-xs font-bold text-slate-100"
                      title={reference.name}
                      dir="auto"
                    >
                      {reference.name}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-400">
                      الإدخال:{" "}
                      <span dir="ltr" className="font-mono">
                        {reference.inputWidth}×{reference.inputHeight}
                      </span>{" "}
                      · الإخراج:{" "}
                      <span dir="ltr" className="font-mono">
                        {reference.outputWidth}×{reference.outputHeight}
                      </span>
                    </p>
                    <p className="text-[10px] leading-5 text-slate-500">
                      تُضبط تلقائياً على أقل من 512×512 قبل الإرسال إلى Cloudflare.
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={uploadDisabled}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-bold text-slate-100 transition hover:border-cyan-400/40 hover:bg-cyan-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {uploading ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Upload size={12} />
                        )}
                        {uploading ? "جارٍ تجهيز الصورة…" : "تبديل الصورة"}
                      </button>
                      <button
                        type="button"
                        onClick={removeReference}
                        disabled={uploadDisabled}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/20 bg-rose-500/5 px-2.5 py-1.5 text-[11px] font-bold text-rose-200 transition hover:border-rose-400/45 hover:bg-rose-500/15 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <X size={12} />
                        إزالة
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (!uploadDisabled) setDragActive(true);
                  }}
                  onDragLeave={(e) => {
                    const next = e.relatedTarget;
                    if (!(next instanceof Node) || !e.currentTarget.contains(next)) {
                      setDragActive(false);
                    }
                  }}
                  onDrop={onDrop}
                >
                  <button
                    type="button"
                    onClick={openFilePicker}
                    disabled={uploadDisabled}
                    className={`flex w-full items-center gap-3 rounded-2xl border border-dashed px-4 py-3.5 text-start transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      dragActive
                        ? "border-cyan-300/70 bg-cyan-500/15"
                        : "border-white/15 bg-white/[0.03] hover:border-cyan-400/50 hover:bg-cyan-500/[0.07]"
                    }`}
                  >
                    <span className="pointer-events-none grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-200">
                      {uploading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <Upload size={18} />
                      )}
                    </span>
                    <span className="pointer-events-none min-w-0 flex-1">
                      <span className="block text-xs font-bold text-slate-100">
                        {uploading
                          ? "جارٍ تجهيز الصورة…"
                          : dragActive
                            ? "أفلت الصورة هنا"
                            : "ارفع صورة لتعديلها أو استخدمها كمرجع"}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-6 text-slate-400">
                        اضغط للاختيار أو اسحب الصورة هنا — JPG أو PNG أو WebP
                      </span>
                      <span className="block text-[10px] leading-5 text-slate-500">
                        تُضبط تلقائياً على أقل من 512×512 ليعمل نموذج التعديل
                        FLUX.2 [klein] 4B.
                      </span>
                    </span>
                  </button>
                </div>
              )}

              {uploadError && (
                <p
                  role="alert"
                  className="mt-2 flex items-start gap-1.5 text-[11px] leading-6 text-rose-300"
                >
                  <AlertTriangle size={13} className="mt-1 shrink-0" />
                  {uploadError}
                </p>
              )}
            </div>

            <div className="mb-2 flex items-end justify-between gap-3">
              <label
                htmlFor="image-prompt"
                className="text-sm font-bold text-slate-100"
              >
                {reference ? "وصف التعديل المطلوب" : "وصف الصورة"}
              </label>
              <span className="text-[11px] text-slate-500">
                <span dir="ltr" className="font-mono">
                  {prompt.length} / {MAX_PROMPT}
                </span>
                {suffix && trimmed && (
                  <span className="ms-2">
                    مع الأسلوب: <span dir="ltr" className="font-mono">{finalLength}</span>
                  </span>
                )}
              </span>
            </div>
            <textarea
              id="image-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
                  e.preventDefault();
                  void generate();
                }
              }}
              rows={5}
              maxLength={MAX_PROMPT}
              disabled={loading}
              dir="auto"
              placeholder={
                reference
                  ? "مثال: حوّل الصورة إلى لوحة ألوان مائية بألوان هادئة مع الحفاظ على نفس التكوين"
                  : "مثال: A cozy Arabic-style library at night, warm lanterns, rain outside the window, cinematic lighting, 35mm photo"
              }
              className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-7 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/50 focus:bg-white/[0.06] disabled:opacity-60"
            />
            <p className="mt-2 text-[11px] leading-6 text-slate-500">
              {reference ? (
                <>
                  💡 اكتب التعديل المطلوب بوضوح (مثل: أضف قبعة حمراء، غيّر
                  الخلفية إلى شاطئ، حوّل الأسلوب إلى أنمي). الإنجليزية تعطي
                  عادةً أدق نتيجة، ويمكنك التجربة بالعربية أيضاً.
                </>
              ) : (
                <>
                  💡 الإنجليزية تعطي عادةً أدق نتيجة مع FLUX، ويمكنك التجربة
                  بالعربية أيضاً. اذكر الموضوع + التفاصيل + الإضاءة + الأسلوب.
                </>
              )}
            </p>

            {/* أمثلة جاهزة */}
            <div className="mt-4">
              <span className="mb-2 block text-xs font-medium text-slate-400">
                {reference
                  ? "أمثلة تعديل جاهزة — اضغط للتجربة:"
                  : "أمثلة جاهزة — اضغط للتجربة:"}
              </span>
              <div className="flex flex-wrap gap-2">
                {examples.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => {
                      setPrompt(ex.prompt);
                      setError(null);
                    }}
                    disabled={loading}
                    title={ex.prompt}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10 hover:text-fuchsia-100 disabled:opacity-50"
                  >
                    <span aria-hidden="true">{ex.emoji}</span>
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            {/* الأسلوب */}
            <div className="mt-5">
              <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Palette size={14} className="text-fuchsia-300" />
                الأسلوب
                {suffix && (
                  <span className="text-[11px] font-normal text-slate-500">
                    — يُضاف وصف الأسلوب تلقائياً إلى الوصف
                  </span>
                )}
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="أسلوب الصورة"
              >
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStyleId(s.id)}
                    disabled={loading}
                    aria-pressed={styleId === s.id}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition disabled:opacity-50 ${
                      styleId === s.id
                        ? "border-fuchsia-400/50 bg-fuchsia-500/25 text-fuchsia-50"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* عدد الخطوات */}
            <div className="mt-5">
              <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Sparkles size={14} className="text-cyan-300" />
                عدد خطوات التوليد
              </span>
              {reference ? (
                <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] px-3 py-2.5 text-[11px] leading-6 text-cyan-100/80">
                  <span className="font-bold text-cyan-100">4 خطوات ثابتة</span>{" "}
                  — نموذج تعديل الصور FLUX.2 [klein] 4B لا يسمح بتغيير عدد
                  الخطوات.
                </div>
              ) : (
                <div
                  className="grid grid-cols-3 gap-2"
                  role="group"
                  aria-label="عدد خطوات التوليد"
                >
                  {STEP_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setSteps(opt.value)}
                      disabled={loading}
                      aria-pressed={steps === opt.value}
                      className={`rounded-xl border px-2 py-2.5 text-center transition disabled:opacity-50 ${
                        steps === opt.value
                          ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-50"
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200"
                      }`}
                    >
                      <span className="block text-xs font-bold">
                        {opt.value} خطوات
                      </span>
                      <span className="mt-0.5 block text-[10px] opacity-75">
                        {opt.hint}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => void generate()}
              disabled={!trimmed || loading || uploading}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-fuchsia-500 via-violet-500 to-indigo-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  {reference ? "جارٍ تعديل الصورة…" : "جارٍ توليد الصورة…"}
                </>
              ) : reference ? (
                <>
                  <WandSparkles size={17} />
                  عدّل الصورة
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  ولّد الصورة
                </>
              )}
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-500">
              اضغط <kbd dir="ltr" className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Ctrl + Enter</kbd>{" "}
              {reference ? "لتعديل الصورة سريعاً" : "للتوليد السريع"}
            </p>
          </div>

          {/* ===== لوحة النتيجة ===== */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080d18]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-300">
                <ImageIcon size={15} className="text-sky-300" />
                لوحة النتيجة
              </span>
              {result && !loading && (
                <span className="chip border-emerald-400/25 bg-emerald-500/10 text-emerald-200">
                  جاهزة
                </span>
              )}
            </div>

            <div
              className="flex flex-1 items-center justify-center p-3.5 sm:p-4"
              aria-live="polite"
            >
              {loading ? (
                <div
                  role="status"
                  className="flex w-full flex-col items-center gap-4 py-12 text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-cyan-500/25 text-fuchsia-200">
                    <Loader2 size={28} className="animate-spin" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-200">
                      {reference ? "جارٍ تعديل الصورة…" : "جارٍ رسم الصورة…"}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-slate-400">
                      {reference
                        ? "FLUX.2 [klein] 4B يعدّل صورتك الآن — عادةً خلال عدة ثوانٍ."
                        : "FLUX يرسم من وصفك الآن — عادةً خلال 3 إلى 8 ثوانٍ."}
                    </p>
                  </div>
                  <div className="h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-l from-fuchsia-400 to-cyan-400" />
                  </div>
                </div>
              ) : result ? (
                <figure className="w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.dataUrl}
                    alt={`${
                      result.mode === "edit"
                        ? "صورة معدّلة بالذكاء الاصطناعي"
                        : "صورة مولّدة بالذكاء الاصطناعي"
                    }: ${result.prompt}`}
                    className="mx-auto max-h-[520px] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
                  />
                  <figcaption className="mt-3 space-y-1.5 px-1 text-center">
                    <p
                      className="line-clamp-2 text-xs leading-6 text-slate-400"
                      dir="auto"
                    >
                      {result.prompt}
                    </p>
                    <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
                      <span>الأسلوب: {result.styleLabel}</span>
                      <span aria-hidden="true">•</span>
                      <span>
                        {result.mode === "edit"
                          ? "تعديل صورة — 4 خطوات ثابتة"
                          : `${result.steps} خطوات`}
                      </span>
                      {result.ms > 0 && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span>
                            زمن المعالجة:{" "}
                            <span dir="ltr" className="font-mono">
                              {(result.ms / 1000).toFixed(1)}s
                            </span>
                          </span>
                        </>
                      )}
                    </p>
                  </figcaption>
                </figure>
              ) : (
                <div className="flex flex-col items-center px-4 py-12 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-3xl border border-dashed border-white/15 bg-white/[0.03] text-slate-500">
                    {reference ? <ImagePlus size={28} /> : <ImageIcon size={28} />}
                  </span>
                  <h4 className="mt-4 text-base font-bold text-slate-200">
                    {reference ? "الصورة المعدّلة ستظهر هنا" : "صورتك ستظهر هنا"}
                  </h4>
                  <p className="mt-2 max-w-xs text-xs leading-7 text-slate-400">
                    {reference
                      ? "الصورة جاهزة للمرجع — اكتب التعديل المطلوب أو اختر مثالاً جاهزاً، ثم اضغط «عدّل الصورة»."
                      : "اكتب وصفاً تفصيلياً بالعربية أو الإنجليزية، أو اختر مثالاً جاهزاً، ثم اضغط «ولّد الصورة»."}
                  </p>
                  <p className="mt-3 max-w-xs text-[11px] leading-6 text-slate-500">
                    {reference
                      ? "كن محدداً فيما تريد تغييره أو الحفاظ عليه — مثل التكوين أو تفاصيل الوجه أو الألوان."
                      : "جرّب أسلوباً مختلفاً أو 6–8 خطوات إذا أردت تفاصيل أدق، أو ارفع صورة لتعديلها."}
                  </p>
                </div>
              )}
            </div>

            {result && !loading && (
              <div className="flex flex-col gap-2 border-t border-white/10 bg-black/20 p-3 sm:flex-row">
                <a
                  href={result.dataUrl}
                  download={result.fileName}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-fuchsia-50"
                >
                  <Download size={15} />
                  تحميل الصورة
                </a>
                <button
                  type="button"
                  onClick={() => void generate()}
                  disabled={!trimmed || loading || uploading}
                  title="تطبيق الوصف والإعدادات الحالية مرة أخرى"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-100 transition hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw size={14} />
                  {reference ? "إعادة التعديل" : "إعادة التوليد"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ===== ملاحظات ===== */}
        <div className="relative mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {NOTES.map((n) => (
            <div
              key={n.title}
              className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <n.icon size={15} className={`mt-1 shrink-0 ${n.color}`} />
              <p className="text-[11px] leading-6 text-slate-400">
                <span className="font-bold text-slate-200">{n.title}</span>{" "}
                {n.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
