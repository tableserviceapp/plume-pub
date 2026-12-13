import {
  TODO,
  bingo,
  darts,
  discoBingo,
  foodNights,
  liveMusic,
  quiz,
} from '@/content/events';

/** Show the value, or a bracketed placeholder the landlord can spot at a glance. */
function orPlaceholder(value: string, placeholder: string) {
  return value === TODO || !value ? `[${placeholder}]` : value;
}

function SmallCard({
  icon,
  eyebrow,
  title,
  children,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[10px] bg-paper p-7 text-ink">
      <span className="text-wine">{icon}</span>
      <span className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brass">
        {eyebrow}
      </span>
      <span className="font-display text-[28px] font-semibold leading-tight text-wine">
        {title}
      </span>
      <span className="text-[15px] leading-relaxed text-ink-soft">
        {children}
      </span>
    </div>
  );
}

export default function WhatsOn() {
  const liveMusicEyebrow = `${orPlaceholder(liveMusic.day, 'DAY')} · ${orPlaceholder(
    liveMusic.time,
    'TIME'
  )}`;
  const foodNightsEyebrow = `${orPlaceholder(foodNights.day, 'DAY')} · monthly`;

  return (
    <section id="whatson" className="bg-wine-deep py-[104px] text-cream">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex max-w-[720px] flex-col gap-3">
            <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-gold">
              What&apos;s on
            </p>
            <h2 className="m-0 font-display text-[clamp(44px,5.5vw,72px)] font-extrabold leading-none tracking-[-0.02em]">
              Eyes down. Lights up. Something on most nights.
            </h2>
          </div>
          <a
            href="#book"
            className="btn bg-gold px-7 py-4 text-wine-deep hover:bg-[#e6c583]"
          >
            Book for an event
          </a>
        </div>

        {/* Two feature cards */}
        <div className="flex flex-wrap gap-6">
          {/* Bingo night.
              TODO: confirm the day and the 7pm / £12 / 8:30pm figures (poster). */}
          <div className="flex flex-[1_1_480px] flex-col gap-5 rounded-xl bg-cream p-11 text-ink">
            <div className="flex items-start justify-between gap-4">
              <span className="text-wine">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M11 10.5h1.5v3" />
                </svg>
              </span>
              <span className="rounded-full bg-wine px-3.5 py-2 text-[13px] font-semibold text-cream">
                {orPlaceholder(bingo.day, 'BINGO DAY')}
              </span>
            </div>
            <h3 className="m-0 font-display text-[clamp(48px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.02em] text-wine">
              Bingo night
            </h3>
            <p className="m-0 text-[17px] leading-relaxed text-ink-soft">
              {bingo.blurb}
            </p>
            <div className="grid grid-cols-3 gap-3 border-t border-line-dashed pt-5">
              {bingo.figures.map((f) => (
                <div key={f.label} className="flex flex-col gap-1">
                  <span className="font-display text-[30px] font-extrabold text-wine">
                    {f.value}
                  </span>
                  <span className="text-[13px] text-muted">{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Disco bingo.
              TODO: disco bingo date, ticket price and start time. */}
          <div className="relative flex flex-[1_1_480px] flex-col gap-5 overflow-hidden rounded-xl bg-gold p-11 text-wine-deep">
            <div className="pointer-events-none absolute -right-16 -top-16 h-[260px] w-[260px] rounded-full border-2 border-dashed border-wine-deep opacity-25" />
            <div className="flex items-start justify-between gap-4">
              <span>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2v3" />
                  <circle cx="12" cy="13" r="8" />
                  <path d="M4 13h16M12 5c-2.5 2.5-2.5 13.5 0 16M12 5c2.5 2.5 2.5 13.5 0 16M6 9h12M6 17h12" />
                </svg>
              </span>
              <span className="rounded-full bg-wine-deep px-3.5 py-2 text-[13px] font-semibold text-gold">
                {orPlaceholder(discoBingo.date, 'DISCO BINGO DATE')}
              </span>
            </div>
            <h3 className="m-0 font-display text-[clamp(48px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-0.02em]">
              Disco bingo
            </h3>
            <p className="m-0 text-[17px] leading-relaxed">{discoBingo.blurb}</p>
            <div className="mt-auto flex flex-wrap gap-2.5">
              <span className="rounded-full border-[1.5px] border-wine-deep px-3.5 py-2 text-sm font-semibold">
                Tickets: {orPlaceholder(discoBingo.price, 'PRICE')}
              </span>
              <span className="rounded-full border-[1.5px] border-wine-deep px-3.5 py-2 text-sm font-semibold">
                Starts: {orPlaceholder(discoBingo.time, 'TIME')}
              </span>
              <span className="rounded-full border-[1.5px] border-wine-deep px-3.5 py-2 text-sm font-semibold">
                Groups welcome
              </span>
            </div>
          </div>
        </div>

        {/* Four smaller cards */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
          <SmallCard
            eyebrow={darts.when}
            title="Interactive darts"
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5.5" />
                <circle cx="12" cy="12" r="1.8" />
                <path d="M12 3v18M3 12h18" />
              </svg>
            }
          >
            {darts.blurb}
          </SmallCard>

          {/* TODO: live music day/time and next act. */}
          <SmallCard
            eyebrow={liveMusicEyebrow}
            title="Live music"
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l11-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="17" cy="16" r="3" />
              </svg>
            }
          >
            {liveMusic.blurb} Next up: {orPlaceholder(liveMusic.act, 'ACT NAME')}.
          </SmallCard>

          {/* TODO: food themed night themes. */}
          <SmallCard
            eyebrow={foodNightsEyebrow}
            title="Food themed nights"
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="13" r="7" />
                <circle cx="12" cy="13" r="3.5" />
                <path d="M2 4v6a2 2 0 0 0 2 2V20M4 4v4M22 4c-2 0-2.5 3-2.5 5.5S21 12 21 12V20" />
              </svg>
            }
          >
            {foodNights.blurb} From{' '}
            {orPlaceholder(foodNights.themes[0] ?? TODO, 'THEME')} to{' '}
            {orPlaceholder(foodNights.themes[1] ?? TODO, 'THEME')}.
          </SmallCard>

          <SmallCard
            eyebrow={quiz.label}
            title="Quiz night"
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" />
                <path d="M12 17.5h.01" />
              </svg>
            }
          >
            {quiz.blurb}
          </SmallCard>
        </div>
      </div>
    </section>
  );
}
