const chips = [
  'Dogs welcome inside & out',
  'Family friendly',
  'Free Wi-Fi',
  'Parking',
];

export default function Garden() {
  return (
    <section id="garden" className="bg-sand py-24">
      <div className="wrap flex flex-wrap items-center gap-14">
        <div className="flex flex-[1_1_440px] flex-col gap-5">
          <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-brass">
            The beer garden
          </p>
          <h2 className="m-0 font-display text-[clamp(32px,4.5vw,44px)] font-semibold leading-tight text-wine">
            Tucked away, out the back.
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-ink-soft">
            A secluded garden that most people walking past never know is there.
            Bring the kids, bring the dog: water bowls are always out, and
            there&apos;s a biscuit behind the bar.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full bg-cream px-4 py-2.5 text-sm font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* TODO: real beer-garden photo. Placeholder until one arrives. */}
        <div className="flex aspect-[4/3] flex-[1_1_460px] items-center justify-center rounded-md bg-[#CFC4AC] text-sm text-[#5E5646]">
          Photo: the beer garden in summer
        </div>
      </div>
    </section>
  );
}
