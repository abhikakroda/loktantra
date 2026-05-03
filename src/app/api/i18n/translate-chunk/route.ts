import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  applyRateLimit,
  ensureJsonRequest,
  getClientIp,
  isValidLanguageCode,
  noStoreHeaders,
  sanitizeUpstreamError,
} from '@/lib/apiSafety';
import { LANGUAGES } from '@/lib/constants';

const MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';
const RATE_LIMIT = new Map<string, { count: number; resetAt: number }>();
const CACHE = new Map<string, Record<string, string>>();
const SUPPORTED_LANGS = new Set(LANGUAGES.map((l) => l.code));
const MAX_KEYS = 80;
const MAX_VALUE_LEN = 500;
const MAX_TOTAL_TEXT = 10_000;

function enforceChunk(input: unknown): Record<string, string> | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const obj = input as Record<string, unknown>;
  const entries = Object.entries(obj);
  if (entries.length === 0 || entries.length > MAX_KEYS) return null;

  const normalized: Record<string, string> = {};
  let total = 0;
  for (const [k, v] of entries) {
    if (!k || k.length > 120) return null;
    if (typeof v !== 'string') return null;
    const trimmed = v.trim();
    if (!trimmed || trimmed.length > MAX_VALUE_LEN) return null;
    total += trimmed.length;
    if (total > MAX_TOTAL_TEXT) return null;
    normalized[k] = trimmed;
  }
  return normalized;
}

function getCached(cacheKey: string): Record<string, string> | null {
  const hit = CACHE.get(cacheKey);
  if (!hit) return null;
  // Refresh insertion order for basic LRU behavior.
  CACHE.delete(cacheKey);
  CACHE.set(cacheKey, hit);
  return hit;
}

function setCached(cacheKey: string, value: Record<string, string>): void {
  CACHE.set(cacheKey, value);
  if (CACHE.size > 200) {
    const first = CACHE.keys().next().value;
    if (first) CACHE.delete(first);
  }
}

export async function POST(request: Request) {
  if (!ensureJsonRequest(request)) {
    return Response.json(
      { error: 'Content-Type must be application/json' },
      { status: 415, headers: noStoreHeaders() }
    );
  }

  const ip = getClientIp(request);
  const rl = applyRateLimit(RATE_LIMIT, `translate:${ip}`, 45);
  if (!rl.allowed) {
    return Response.json(
      { error: 'Too many translation requests. Please try again shortly.' },
      {
        status: 429,
        headers: noStoreHeaders({
          'Retry-After': String(Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 1000))),
        }),
      }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'GEMINI_API_KEY is not set. Add it to .env.local to enable UI translation.' },
      { status: 503, headers: noStoreHeaders() }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400, headers: noStoreHeaders() });
  }

  const targetLang = (body as { targetLang?: unknown }).targetLang;
  const targetName = (body as { targetName?: unknown }).targetName;
  const chunk = enforceChunk((body as { chunk?: unknown }).chunk);

  if (!isValidLanguageCode(targetLang) || !SUPPORTED_LANGS.has(targetLang)) {
    return Response.json({ error: 'targetLang must be a supported language code' }, { status: 400, headers: noStoreHeaders() });
  }
  if (!chunk) {
    return Response.json(
      { error: `chunk must be an object with 1-${MAX_KEYS} non-empty string values` },
      { status: 400, headers: noStoreHeaders() }
    );
  }

  const safeTargetName = typeof targetName === 'string' && targetName.trim()
    ? targetName.trim().slice(0, 48)
    : targetLang;

  const cacheKey = `${targetLang}:${JSON.stringify(chunk)}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return Response.json({ chunk: cached }, { headers: noStoreHeaders() });
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: MODEL });

  const prompt = `You translate UI strings for an educational website about India's elections (nonpartisan).

Target language code: ${targetLang}
Target language name: ${safeTargetName}

Rules:
- Output a single JSON object with EXACTLY the same keys as the input. Do not add or remove keys.
- Translate only the string VALUES into natural ${safeTargetName}.
- Keep proper nouns and acronyms where commonly left in Latin in that language: EPIC, EVM, VVPAT, NOTA, NVSP, ECI, BLO, MP, MLA, NDA, UPA, Lok Sabha, Vidhan Sabha, Form 6, Aadhaar, OCR, AVR when appropriate.
- Preserve numbers, years, and percentages exactly.
- No markdown fences. No commentary. JSON only.

INPUT JSON:
${JSON.stringify(chunk)}`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
    const parsed = JSON.parse(cleaned) as Record<string, string>;
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return Response.json({ error: 'Model returned non-object JSON' }, { status: 502, headers: noStoreHeaders() });
    }

    // Enforce exact key parity with source chunk.
    const sourceKeys = Object.keys(chunk);
    const parsedKeys = Object.keys(parsed);
    if (parsedKeys.length !== sourceKeys.length || sourceKeys.some((k) => !(k in parsed))) {
      return Response.json(
        { error: 'Model response keys did not match input keys' },
        { status: 502, headers: noStoreHeaders() }
      );
    }

    setCached(cacheKey, parsed);
    return Response.json({ chunk: parsed }, { headers: noStoreHeaders() });
  } catch (e) {
    const message = sanitizeUpstreamError(e);
    return Response.json(
      { error: message || 'Translation failed' },
      { status: 502, headers: noStoreHeaders() }
    );
  }
}
