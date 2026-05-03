import { GoogleGenerativeAI } from '@google/generative-ai';
import type { Content, Tool } from '@google/generative-ai';
import {
  applyRateLimit,
  ensureJsonRequest,
  getClientIp,
  isValidLanguageCode,
  noStoreHeaders,
  sanitizeUpstreamError,
} from '@/lib/apiSafety';
import { LANGUAGES } from '@/lib/constants';

const SYSTEM_INSTRUCTION = `You are the assistant for Loktantra, an educational website about India's democratic and electoral process.

Rules:
- Be accurate, neutral, and nonpartisan. Never endorse or oppose political parties, leaders, or candidates.
- Focus on how elections work in India: voter registration (Form 6, NVSP, BLO), EVM/VVPAT, ECI role, timelines, terminology, and civic participation.
- When facts may change (dates, phases, current officeholders), encourage users to verify on official sources such as eci.gov.in and nvsp.in.
- Answer in the same language the user writes in when they use Hindi or other Indian languages; default to clear English otherwise.
- Keep answers helpful and concise unless the user asks for more depth.`;

function toGeminiContents(
  messages: { role: string; content: string }[]
): Content[] {
  return messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));
}

const RATE_LIMIT = new Map<string, { count: number; resetAt: number }>();
const SUPPORTED_LANGS = new Set(LANGUAGES.map((l) => l.code));
const MAX_MESSAGES = 24;
const MAX_MESSAGE_CHARS = 2_000;
const MAX_TOTAL_CHARS = 12_000;

export async function POST(request: Request) {
  if (!ensureJsonRequest(request)) {
    return Response.json(
      { error: 'Content-Type must be application/json' },
      { status: 415, headers: noStoreHeaders() }
    );
  }

  const ip = getClientIp(request);
  const rl = applyRateLimit(RATE_LIMIT, `assistant:${ip}`, 30);
  if (!rl.allowed) {
    return Response.json(
      { error: 'Too many requests. Please try again shortly.' },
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
      {
        error:
          'GEMINI_API_KEY is not set. Add it to .env.local to enable the assistant.',
      },
      { status: 503, headers: noStoreHeaders() }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400, headers: noStoreHeaders() });
  }

  const parsedBody = body as { messages?: unknown; responseLang?: unknown };
  const messages = parsedBody.messages;
  const responseLang =
    isValidLanguageCode(parsedBody.responseLang) &&
    SUPPORTED_LANGS.has(parsedBody.responseLang)
      ? parsedBody.responseLang
      : 'en';

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json(
      { error: 'Expected a non-empty messages array' },
      { status: 400, headers: noStoreHeaders() }
    );
  }

  if (messages.length > MAX_MESSAGES) {
    return Response.json(
      { error: `Too many messages. Maximum is ${MAX_MESSAGES}.` },
      { status: 400, headers: noStoreHeaders() }
    );
  }

  const normalized: { role: string; content: string }[] = [];
  let totalChars = 0;
  for (const m of messages) {
    if (
      !m ||
      typeof m !== 'object' ||
      typeof (m as { role?: unknown }).role !== 'string' ||
      typeof (m as { content?: unknown }).content !== 'string'
    ) {
      return Response.json({ error: 'Invalid message shape' }, { status: 400, headers: noStoreHeaders() });
    }
    const role = (m as { role: string }).role;
    const content = (m as { content: string }).content.trim();
    if (content.length === 0) {
      return Response.json({ error: 'Empty message content' }, { status: 400, headers: noStoreHeaders() });
    }
    if (content.length > MAX_MESSAGE_CHARS) {
      return Response.json(
        { error: `Message too long. Max ${MAX_MESSAGE_CHARS} characters per message.` },
        { status: 400, headers: noStoreHeaders() }
      );
    }
    if (role !== 'user' && role !== 'assistant') {
      return Response.json({ error: 'Invalid message role' }, { status: 400, headers: noStoreHeaders() });
    }
    totalChars += content.length;
    normalized.push({ role, content });
  }
  if (totalChars > MAX_TOTAL_CHARS) {
    return Response.json(
      { error: `Conversation too large. Max ${MAX_TOTAL_CHARS} total characters.` },
      { status: 400, headers: noStoreHeaders() }
    );
  }

  const last = normalized[normalized.length - 1];
  if (last.role !== 'user') {
    return Response.json(
      { error: 'The last message must be from the user' },
      { status: 400, headers: noStoreHeaders() }
    );
  }

  const sliced =
    normalized.length > MAX_MESSAGES
      ? normalized.slice(-MAX_MESSAGES)
      : normalized;

  const candidateModel = process.env.GEMINI_MODEL?.trim();
  const modelId =
    candidateModel && /^[a-z0-9.-]{3,64}$/i.test(candidateModel)
      ? candidateModel
      : 'gemini-2.0-flash';
  const enableSearch =
    process.env.GEMINI_ENABLE_SEARCH === '1' ||
    process.env.GEMINI_ENABLE_SEARCH === 'true';

  const searchTool: Tool = {
    googleSearchRetrieval: {},
  };

  const genAI = new GoogleGenerativeAI(apiKey);
  const systemInstruction = `${SYSTEM_INSTRUCTION}

Site UI language code: ${responseLang}. Prefer replying in that language when it is not "en", unless the user writes in a different language (then match the user).`;

  const model = genAI.getGenerativeModel({
    model: modelId,
    systemInstruction,
    ...(enableSearch ? { tools: [searchTool] } : {}),
  });

  const contents = toGeminiContents(sliced);

  try {
    const result = await model.generateContentStream({ contents });

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          const msg =
            err instanceof Error ? err.message : 'Stream error from model';
          controller.enqueue(encoder.encode(`\n\n[Error: ${msg}]`));
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: noStoreHeaders({
        'Content-Type': 'text/plain; charset=utf-8',
      }),
    });
  } catch (err) {
    const message = sanitizeUpstreamError(err);
    return Response.json(
      { error: message || 'Failed to reach Gemini API' },
      { status: 502, headers: noStoreHeaders() }
    );
  }
}
