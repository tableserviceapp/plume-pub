import { guestAle, regularAles } from '@/content/ales';

export default function OnTap() {
  const guest = guestAle === 'TODO' ? '[GUEST ALE]' : guestAle;

  return (
    <section id="ales" className="bg-wine py-24 text-cream">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-gold">
              On the bar
            </p>
            <h2 className="m-0 font-display text-[clamp(32px,4.5vw,44px)] font-semibold leading-tight">
              Three regulars and a guest.
            </h2>
          </div>
          <p className="m-0 max-w-[380px] text-base leading-relaxed text-blush">
            Cask ales kept properly in the cellar, plus lagers, cider, wine and
            soft drinks.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {regularAles.map((ale) => (
            <div
              key={ale.name}
              className="flex flex-col gap-2.5 rounded-md border border-wine-line p-7"
            >
              <span className="text-[13px] font-semibold text-gold">
                {ale.abv}
              </span>
              <span className="font-display text-[26px] font-semibold">
                {ale.name}
              </span>
              <span className="text-[15px] leading-normal text-blush">
                {ale.note}
              </span>
            </div>
          ))}

          {/* Guest pump. TODO: the current guest ale, in content/ales.ts. */}
          <div className="flex flex-col gap-2.5 rounded-md bg-gold p-7 text-wine">
            <span className="text-[13px] font-semibold">Changes regularly</span>
            <span className="font-display text-[26px] font-semibold">
              The guest pump
            </span>
            <span className="text-[15px] leading-normal">
              This week: {guest}. Ask at the bar what&apos;s next.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
