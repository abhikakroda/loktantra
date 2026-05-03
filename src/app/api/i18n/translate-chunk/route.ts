import { GoogleGenerativeAI } from '@google/generative-ai';

const MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-2.0-flash';

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'GEMINI_API_KEY is not set. Add it to .env.local to enable UI translation.' },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const targetLang = (body as { targetLang?: string }).targetLang;
  const targetName = (body as { targetName?: string }).targetName;
  const chunk = (body as { chunk?: unknown }).chunk;

  if (!targetLang || typeof targetLang !== 'string') {
    return Response.json({ error: 'targetLang required' }, { status: 400 });
  }
  if (!chunk || typeof chunk !== 'object' || Array.isArray(chunk)) {
    return Response.json({ error: 'chunk object required' }, { status: 400 });
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: MODEL });

  const prompt = `You translate UI strings for an educational website about India's elections (nonpartisan).

Target language code: ${targetLang}
Target language name: ${targetName ?? targetLang}

Rules:
- Output a single JSON object with EXACTLY the same keys as the input. Do not add or remove keys.
- Translate only the string VALUES into natural ${targetName ?? targetLang}.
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
      return Response.json({ error: 'Model returned non-object JSON' }, { status: 502 });
    }
    return Response.json({ chunk: parsed });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Translation failed';
    return Response.json({ error: message }, { status: 502 });
  }
}
