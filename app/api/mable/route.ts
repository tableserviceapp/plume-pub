import { NextResponse } from 'next/server';
import { matchMableAnswer } from '@/content/mable';

export const runtime = 'nodejs';

// Ask Mable. For now this keyword-matches the canned answers server-side.
// The AI path is left behind MABLE_AI_ENABLED (off by default): when it's
// switched on and an ANTHROPIC_API_KEY is present, swap in a real call using
// buildMableSystemPrompt() from content/mable.ts.
export async function POST(req: Request) {
  let message = '';
  try {
    const body = (await req.json()) as { message?: unknown };
    if (typeof body.message === 'string') message = body.message.slice(0, 500);
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  if (!message.trim()) {
    return NextResponse.json({ error: 'Empty message' }, { status: 400 });
  }

  const aiEnabled = process.env.MABLE_AI_ENABLED === 'true';
  if (aiEnabled && process.env.ANTHROPIC_API_KEY) {
    // TODO: wire a real LLM call here (Anthropic SDK), with the system prompt
    // from buildMableSystemPrompt(). Falls through to canned answers until then.
  }

  const { a, book } = matchMableAnswer(message);
  return NextResponse.json({ answer: a, book: Boolean(book) });
}
