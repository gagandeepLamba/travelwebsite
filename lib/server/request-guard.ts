import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/constants/site";

/**
 * Abuse protection for the public form endpoints. Every check fails closed and
 * returns a generic error, so nothing about the internals leaks to the caller.
 *
 * - Origin check: browsers always send Origin on a POST, so a request from
 *   another website (CSRF-style spam) or with no origin at all is refused.
 * - Body size cap: stops oversized payloads before they are parsed.
 * - Rate limit: per IP, per endpoint, in memory. On serverless hosts each
 *   instance keeps its own counter, so this is a first line of defence; put
 *   Vercel's firewall rate limiting in front for a hard, global limit.
 * - Honeypot: a hidden "website" field that people never see or fill in.
 *   Bots that fill every field get a fake success and nothing is sent.
 */

const MAX_BODY_BYTES = 32 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MAX_TRACKED_IPS = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
}

function allowedOrigins(request: Request): Set<string> {
  const origins = new Set<string>();
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (host) {
    origins.add(`https://${host}`);
    if (process.env.NODE_ENV !== "production") origins.add(`http://${host}`);
  }
  const site = siteConfig.url;
  if (site) {
    try {
      const url = new URL(site);
      origins.add(url.origin);
      // Accept both the apex and the www host.
      const alt = url.hostname.startsWith("www.") ? url.hostname.slice(4) : `www.${url.hostname}`;
      origins.add(`${url.protocol}//${alt}`);
    } catch {}
  }
  return origins;
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    if (hits.size >= MAX_TRACKED_IPS) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      if (hits.size >= MAX_TRACKED_IPS) hits.clear();
    }
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

type GuardResult = { ok: true; body: unknown } | { ok: false; response: NextResponse };

const fail = (error: string, status: number, headers?: Record<string, string>): GuardResult => ({
  ok: false,
  response: NextResponse.json({ error }, { status, headers }),
});

/** Runs the abuse checks and returns the parsed JSON body, or the response to send instead. */
export async function guardFormRequest(request: Request, endpoint: string): Promise<GuardResult> {
  const origin = request.headers.get("origin");
  if (!origin || !allowedOrigins(request).has(origin)) {
    return fail("Forbidden", 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return fail("Unsupported content type", 415);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return fail("Request too large", 413);

  if (isRateLimited(`${endpoint}:${clientIp(request)}`)) {
    return fail("Too many requests. Please try again later or WhatsApp us.", 429, {
      "Retry-After": String(WINDOW_MS / 1000),
    });
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return fail("Invalid request body", 400);
  }
  if (raw.length > MAX_BODY_BYTES) return fail("Request too large", 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("Invalid request body", 400);
  }

  if (body && typeof body === "object" && "website" in body && (body as { website?: unknown }).website) {
    // Honeypot tripped: pretend it worked so the bot moves on.
    return { ok: false, response: NextResponse.json({ ok: true }) };
  }

  return { ok: true, body };
}
