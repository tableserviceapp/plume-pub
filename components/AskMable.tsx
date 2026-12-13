'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { mableFallback, mableIntro, mableQuestions } from '@/content/mable';

type Msg = { from: 'you' | 'mable'; text: string };

export default function AskMable() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'mable', text: mableIntro }]);
  const [draft, setDraft] = useState('');
  const [showBook, setShowBook] = useState(false);
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setBusy(true);
    setDraft('');
    setMsgs((m) => [...m, { from: 'you', text: q } as Msg].slice(-8));

    let answer = mableFallback;
    let book = false;
    try {
      const res = await fetch('/api/mable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer: string; book?: boolean };
        answer = data.answer || mableFallback;
        book = Boolean(data.book);
      }
    } catch {
      // Network fail — fall back to the canned reply, matching the chips.
    }

    setMsgs((m) => [...m, { from: 'mable', text: answer } as Msg].slice(-8));
    setShowBook(book);
    setBusy(false);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    });
  }

  return (
    <section id="mable" className="bg-sand py-24">
      <div className="wrap flex flex-wrap items-stretch gap-12">
        {/* Left: intro + photo + game link */}
        <div className="flex flex-[1_1_380px] flex-col gap-5">
          <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-brass">
            Meet the pub dog
          </p>
          <h2 className="m-0 font-display text-[clamp(32px,5vw,48px)] font-semibold leading-tight text-wine">
            Ask Mable a question, or book a table with her.
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-ink-soft">
            Mable keeps an eye on the door and knows everything about the place:
            the menu, the quiz, where to sit with your own dog. Ask her anything.
          </p>
          <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-lg">
            <Image
              src="/images/mable.jpg"
              alt="Mable, the Plume of Feathers pub dog, sitting by the bar"
              fill
              sizes="(max-width: 700px) 100vw, 420px"
              className="object-cover"
            />
          </div>
          <a
            href="/mable-dash"
            className="btn self-start bg-wine px-6 py-4 text-cream hover:bg-wine-deep"
          >
            Play Mable&apos;s Sausage Dash
          </a>
        </div>

        {/* Right: chat card */}
        <div className="flex flex-[1_1_480px] flex-col overflow-hidden rounded-xl border border-line bg-paper shadow-[0_20px_50px_rgba(74,15,25,0.12)]">
          <div className="flex items-center gap-3.5 bg-wine px-6 py-[18px] text-cream">
            <Image
              src="/images/mable.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border-2 border-gold object-cover object-[50%_30%]"
            />
            <div className="flex flex-col gap-0.5">
              <span className="font-display text-[20px] font-semibold">Mable</span>
              <span className="text-[13px] text-blush">
                Pub dog · usually replies with a wag
              </span>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex min-h-[340px] flex-1 flex-col gap-3 overflow-y-auto bg-paper p-6"
            aria-live="polite"
          >
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === 'you'
                    ? 'max-w-[80%] self-end rounded-[16px_16px_4px_16px] bg-wine px-4 py-3 text-[15px] leading-normal text-cream'
                    : 'max-w-[85%] self-start rounded-[16px_16px_16px_4px] bg-[#F1E7D6] px-4 py-3 text-[15px] leading-normal text-ink'
                }
              >
                {m.text}
              </div>
            ))}
            {showBook && (
              <a
                href="#book"
                className="btn self-start bg-gold px-5 py-3 text-[15px] text-wine-deep hover:bg-[#e6c583]"
              >
                Go to the booking form
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2 px-6 pb-4">
            {mableQuestions.map((c) => (
              <button
                key={c.q}
                type="button"
                disabled={busy}
                onClick={() => ask(c.q)}
                className="min-h-11 rounded-full border-[1.5px] border-wine bg-paper px-4 text-sm font-medium text-wine disabled:opacity-50"
              >
                {c.q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
            className="flex gap-2.5 border-t border-line px-6 py-4"
          >
            <label htmlFor="askMable" className="sr-only">
              Ask Mable
            </label>
            <input
              id="askMable"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask Mable anything…"
              className="h-12 min-w-0 flex-1 rounded-full border border-line-input bg-cream px-[18px] text-ink"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={busy}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-wine text-cream disabled:opacity-50"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
