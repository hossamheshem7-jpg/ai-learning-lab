import type { NextRequest } from "next/server";

export const maxDuration = 60;

const MODEL = "@cf/black-forest-labs/flux-1-schnell";
const MAX_PROMPT_LENGTH = 2000;
const DEFAULT_STEPS = 4;
const MIN_STEPS = 1;
const MAX_STEPS = 8;
const UPSTREAM_TIMEOUT_MS = 60_000;

type ImageRequestBody = {
  prompt?: unknown;
  steps?: unknown;
};

type CloudflareImageResponse = {
  success?: boolean;
  result?: {
    image?: unknown;
  };
  errors?: Array<{ message?: string }>;
};

function jsonError(error: string, status: number) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();
  if (!accountId || !apiToken) {
    return jsonError("MISSING_KEY", 500);
  }

  let body: ImageRequestBody;
  try {
    body = (await request.json()) as ImageRequestBody;
  } catch {
    return jsonError("BAD_REQUEST", 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonError("BAD_REQUEST", 400);
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > MAX_PROMPT_LENGTH) {
    return jsonError("BAD_REQUEST", 400);
  }

  let steps = DEFAULT_STEPS;
  if (body.steps !== undefined && body.steps !== null) {
    if (
      typeof body.steps !== "number" ||
      !Number.isInteger(body.steps) ||
      body.steps < MIN_STEPS ||
      body.steps > MAX_STEPS
    ) {
      return jsonError("BAD_REQUEST", 400);
    }
    steps = body.steps;
  }

  const startedAt = Date.now();

  try {
    const upstream = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${MODEL}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, steps }),
        cache: "no-store",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      },
    );

    const raw = await upstream.text();
    let data: CloudflareImageResponse | null = null;
    try {
      data = JSON.parse(raw) as CloudflareImageResponse;
    } catch {
      data = null;
    }

    const errorText = JSON.stringify(data?.errors ?? "").toLowerCase();
    const quotaReached =
      upstream.status === 429 ||
      /neuron|daily|quota|rate limit|allocation|3036/.test(errorText);

    if (quotaReached) {
      return jsonError("RATE_LIMIT", 429);
    }

    if (!upstream.ok || !data?.success) {
      return jsonError("UPSTREAM", 502);
    }

    const image = typeof data.result?.image === "string" ? data.result.image.trim() : "";
    if (!image) {
      return jsonError("UPSTREAM", 502);
    }

    const imageUrl = image.startsWith("data:image/")
      ? image
      : `data:image/jpeg;base64,${image}`;

    return Response.json(
      {
        image: imageUrl,
        meta: {
          model: MODEL,
          steps,
          ms: Date.now() - startedAt,
        },
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    const name = err instanceof Error ? err.name : "";
    if (name === "TimeoutError" || name === "AbortError") {
      return jsonError("TIMEOUT", 504);
    }
    return jsonError("UPSTREAM", 502);
  }
}
