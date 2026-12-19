import type { NextRequest } from "next/server";

export const maxDuration = 60;

const GENERATE_MODEL = "@cf/black-forest-labs/flux-1-schnell";
const EDIT_MODEL = "@cf/black-forest-labs/flux-2-klein-4b";
const MAX_PROMPT_LENGTH = 2000;
const DEFAULT_STEPS = 4;
const EDIT_STEPS = 4;
const MIN_STEPS = 1;
const MAX_STEPS = 8;
const DEFAULT_EDIT_WIDTH = 1024;
const DEFAULT_EDIT_HEIGHT = 1024;
const MIN_EDIT_DIMENSION = 256;
const MAX_EDIT_DIMENSION = 1920;
const MAX_IMAGE_DATA_URL_LENGTH = 1_600_000;
const MAX_IMAGE_BYTES = 1_200_000;
const UPSTREAM_TIMEOUT_MS = 60_000;

type ImageRequestBody = {
  prompt?: unknown;
  steps?: unknown;
  image?: unknown;
  width?: unknown;
  height?: unknown;
};

type CloudflareImageResponse = {
  success?: boolean;
  result?: {
    image?: unknown;
  };
  errors?: Array<{ message?: string }>;
};

type ParsedReference = {
  bytes: Uint8Array<ArrayBuffer>;
  mime: "image/jpeg" | "image/png" | "image/webp";
  extension: "jpg" | "png" | "webp";
};

function jsonError(error: string, status: number) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function matchesBytes(bytes: Uint8Array, signature: number[], offset = 0) {
  if (bytes.length < offset + signature.length) return false;
  return signature.every((value, index) => bytes[offset + index] === value);
}

function hasExpectedSignature(bytes: Uint8Array, mime: ParsedReference["mime"]) {
  if (mime === "image/jpeg") {
    return matchesBytes(bytes, [0xff, 0xd8, 0xff]);
  }
  if (mime === "image/png") {
    return matchesBytes(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  }
  return (
    matchesBytes(bytes, [0x52, 0x49, 0x46, 0x46]) &&
    matchesBytes(bytes, [0x57, 0x45, 0x42, 0x50], 8)
  );
}

function parseReferenceImage(value: unknown): ParsedReference | null {
  if (typeof value !== "string") return null;
  const input = value.trim();
  if (!input || input.length > MAX_IMAGE_DATA_URL_LENGTH) return null;

  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/i.exec(
    input,
  );
  if (!match) return null;

  const mime = match[1].toLowerCase() as ParsedReference["mime"];
  const base64 = match[2];
  if (base64.length % 4 !== 0) return null;

  const buffer = Buffer.from(base64, "base64");
  if (buffer.length < 16 || buffer.length > MAX_IMAGE_BYTES) return null;

  const bytes = new Uint8Array(buffer.length);
  bytes.set(buffer);
  if (!hasExpectedSignature(bytes, mime)) return null;

  return {
    bytes,
    mime,
    extension: mime === "image/jpeg" ? "jpg" : mime === "image/png" ? "png" : "webp",
  };
}

function parseEditDimension(value: unknown, fallback: number): number | null {
  if (value === undefined || value === null) return fallback;
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < MIN_EDIT_DIMENSION ||
    value > MAX_EDIT_DIMENSION
  ) {
    return null;
  }
  return value;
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

  const hasReferenceImage = body.image !== undefined && body.image !== null;
  let reference: ParsedReference | null = null;
  if (hasReferenceImage) {
    reference = parseReferenceImage(body.image);
    if (!reference) {
      return jsonError("BAD_REQUEST", 400);
    }
  }

  let steps = DEFAULT_STEPS;
  let width = DEFAULT_EDIT_WIDTH;
  let height = DEFAULT_EDIT_HEIGHT;
  let model = GENERATE_MODEL;
  let mode: "generate" | "edit" = "generate";

  if (reference) {
    model = EDIT_MODEL;
    mode = "edit";
    steps = EDIT_STEPS;

    const parsedWidth = parseEditDimension(body.width, DEFAULT_EDIT_WIDTH);
    const parsedHeight = parseEditDimension(body.height, DEFAULT_EDIT_HEIGHT);
    if (parsedWidth === null || parsedHeight === null) {
      return jsonError("BAD_REQUEST", 400);
    }
    width = parsedWidth;
    height = parsedHeight;
  } else if (body.steps !== undefined && body.steps !== null) {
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
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${model}`;
    let upstream: Response;

    if (reference) {
      const form = new FormData();
      form.append("prompt", prompt);
      form.append(
        "input_image_0",
        new Blob([reference.bytes], { type: reference.mime }),
        `reference.${reference.extension}`,
      );
      form.append("width", String(width));
      form.append("height", String(height));

      upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
        },
        body: form,
        cache: "no-store",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });
    } else {
      upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt, steps }),
        cache: "no-store",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });
    }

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
          model,
          mode,
          steps,
          ms: Date.now() - startedAt,
          ...(reference ? { width, height } : {}),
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
