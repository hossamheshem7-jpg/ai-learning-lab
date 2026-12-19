import type { NextRequest } from "next/server";

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) {
    return Response.json({ error: "MISSING_KEY" }, { status: 500 });
  }

  let body: { model?: string; messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  const { model, messages } = body;
  if (
    typeof model !== "string" ||
    !model ||
    !Array.isArray(messages) ||
    messages.length === 0
  ) {
    return Response.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  const safeMessages = messages
    .filter(
      (m) =>
        m &&
        (m.role === "system" || m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string",
    )
    .slice(-24);

  try {
    const upstream = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "AI Learning Lab",
        },
        body: JSON.stringify({
          model,
          messages: safeMessages,
          stream: true,
        }),
      },
    );

    if (!upstream.ok || !upstream.body) {
      const text = await upstream.text().catch(() => "");
      let message = text || `Upstream error ${upstream.status}`;
      try {
        const parsed = JSON.parse(text) as { error?: { message?: string } };
        if (parsed?.error?.message) message = parsed.error.message;
      } catch {
        // keep raw text
      }
      return Response.json(
        { error: message.slice(0, 600) },
        { status: upstream.status || 502 },
      );
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return Response.json(
      { error: `تعذر الاتصال بـ OpenRouter: ${message}` },
      { status: 502 },
    );
  }
}
