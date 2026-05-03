import { GoogleGenerativeAI } from '@google/generative-ai';
import type { Content, Tool } from '@google/generative-ai';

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

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          'GEMINI_API_KEY is not set. Add it to .env.local to enable the assistant.',
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsedBody = body as { messages?: unknown; responseLang?: unknown };
  const messages = parsedBody.messages;
  const responseLang =
    typeof parsedBody.responseLang === 'string' && parsedBody.responseLang.length <= 12
      ? parsedBody.responseLang
      : 'en';

  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json(
      { error: 'Expected a non-empty messages array' },
      { status: 400 }
    );
  }

  const normalized: { role: string; content: string }[] = [];
  for (const m of messages) {
    if (
      !m ||
      typeof m !== 'object' ||
      typeof (m as { role?: unknown }).role !== 'string' ||
      typeof (m as { content?: unknown }).content !== 'string'
    ) {
      return Response.json({ error: 'Invalid message shape' }, { status: 400 });
    }
    const role = (m as { role: string }).role;
    const content = (m as { content: string }).content.trim();
    if (content.length === 0) {
      return Response.json({ error: 'Empty message content' }, { status: 400 });
    }
    if (role !== 'user' && role !== 'assistant') {
      return Response.json({ error: 'Invalid message role' }, { status: 400 });
    }
    normalized.push({ role, content });
  }

  const last = normalized[normalized.length - 1];
  if (last.role !== 'user') {
    return Response.json(
      { error: 'The last message must be from the user' },
      { status: 400 }
    );
  }

  const maxMessages = 24;
  const sliced =
    normalized.length > maxMessages
      ? normalized.slice(-maxMessages)
      : normalized;

  const modelId =
    process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';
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
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to reach Gemini API';
    return Response.json({ error: message }, { status: 502 });
  }
}
