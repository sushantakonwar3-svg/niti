import { NextResponse } from "next/server";

import {
  GeminiRequestError,
  generateReading,
  getModelCandidates,
} from "@/lib/gemini";
import { buildLocalReading } from "@/lib/local";
import {
  MAX_QUESTION_LENGTH,
  MIN_QUESTION_LENGTH,
  type ErrorResponse,
  type GuideResponse,
  type SourceChoice,
} from "@/lib/types";

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const buckets = new Map<string, number[]>();

function isRateLimited(clientId: string): boolean {
  const now = Date.now();
  const recent = (buckets.get(clientId) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    buckets.set(clientId, recent);
    return true;
  }

  recent.push(now);
  buckets.set(clientId, recent);

  if (buckets.size > 500) {
    for (const [key, times] of buckets) {
      if (!times.some((time) => now - time < WINDOW_MS)) {
        buckets.delete(key);
      }
    }
  }

  return false;
}

function clientIdFrom(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function isSourceChoice(value: unknown): value is SourceChoice {
  return value === "both" || value === "gita" || value === "arthashastra";
}

export async function POST(request: Request) {
  if (isRateLimited(clientIdFrom(request))) {
    return NextResponse.json<ErrorResponse>(
      { error: "You have asked several questions in a short time. Wait a minute, then try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ErrorResponse>(
      { error: "Please send a question." },
      { status: 400 },
    );
  }

  const payload =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const question =
    typeof payload.question === "string" ? payload.question.trim() : "";
  const source = isSourceChoice(payload.source) ? payload.source : "both";

  if (question.length < MIN_QUESTION_LENGTH) {
    return NextResponse.json<ErrorResponse>(
      { error: "Please add a little more detail about your situation." },
      { status: 400 },
    );
  }

  if (question.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json<ErrorResponse>(
      { error: `Please keep your question under ${MAX_QUESTION_LENGTH} characters.` },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  // Without a key, use the built-in guide so the page still gives a reading.
  // When Gemini is unavailable, the built-in guide takes over instead of an error.
  if (!apiKey) {
    return NextResponse.json<GuideResponse>({
      reading: buildLocalReading(question, source),
      meta: { demo: true, model: null, source, local: true },
    });
  }

  try {
    const { reading, model } = await generateReading(question, source, apiKey);
    return NextResponse.json<GuideResponse>({
      reading,
      meta: { demo: false, model, source, local: false },
    });
  } catch (error) {
    if (error instanceof GeminiRequestError) {
      console.error(`[niti] Gemini unavailable, using built-in guide: ${error.message}`);
    } else {
      console.error(
        "[niti] Unexpected guide error, using built-in guide:",
        error instanceof Error ? error.message : "unknown error",
      );
    }

    return NextResponse.json<GuideResponse>({
      reading: buildLocalReading(question, source),
      meta: { demo: false, model: null, source, local: true },
    });
  }
}

export async function GET() {
  return NextResponse.json({
    configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    models: getModelCandidates(),
  });
}
