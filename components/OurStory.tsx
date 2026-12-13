// Two portrait photo slots stay as labelled placeholders until real photos of
// the bar and fireside arrive (see README / content TODOs).
function PhotoSlot({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`flex aspect-[3/4] w-full items-center justify-center rounded-md bg-[#E4DBC8] text-[13px] text-[#6B6456] ${className}`}
    >
      Photo: {label}
    </div>
  );
}

export default function OurStory() {
  return (
    <section className="py-24">
      <div className="wrap flex flex-wrap items-center gap-14">
        <div className="grid flex-[1_1_400px] grid-cols-2 gap-4">
          <PhotoSlot label="the bar" />
          <PhotoSlot label="fireside" className="mt-12" />
        </div>
        <div className="flex flex-[1_1_440px] flex-col gap-5">
          <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-brass">
            Our story
          </p>
          <h2 className="m-0 font-display text-[clamp(32px,4.5vw,44px)] font-semibold leading-tight text-wine">
            Seventeenth-century timbers. Same warm welcome.
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-ink-soft">
            The Plume started life as a timber-framed house in the 1600s, picked
            up its red-brick front in the early 1800s, and has been the village
            pub since around 1762. Victorian landlords here doubled as
            wheelwrights and straw binders. Today it&apos;s where Ickleford meets
            for a pint, a roast, and the match.
          </p>
          <p className="m-0 text-[17px] leading-relaxed text-ink-soft">
            It&apos;s a Grade II listed building, so mind your head on the beams.
          </p>
        </div>
      </div>
    </section>
  );
}
