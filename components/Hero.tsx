import Image from 'next/image';

const stats = [
  { value: 'c.1762', label: 'Pouring pints on the green' },
  { value: 'Grade II', label: 'Listed, beams and all' },
  { value: '4 cask ales', label: 'Three regulars and a guest' },
  { value: 'Dogs & kids', label: 'Always welcome' },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden bg-wine-ink text-cream"
      style={{ minHeight: 'max(800px, 100svh)' }}
    >
      {/* Full-bleed frontage with a slow Ken Burns zoom, under a wine tint.
          TODO: the supplied frontage.jpg is only 490px wide. It's used here
          large and heavily tinted; swap in a high-res photo when one arrives. */}
      <Image
        src="/images/frontage.jpg"
        alt="The Plume of Feathers, a red-brick village pub on Upper Green in Ickleford"
        fill
        priority
        sizes="100vw"
        className="animate-kenburns object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(42,8,16,0.66)' }}
      />

      <div className="wrap relative flex w-full flex-1 flex-col justify-center gap-7 pb-[72px] pt-24">
        {/* Rotating gold text ring with the static logo in the centre (desktop) */}
        <div className="absolute right-8 top-16 hidden h-[190px] w-[190px] lg:block">
          <svg
            width="190"
            height="190"
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="animate-spin360"
          >
            <defs>
              <path
                id="badgeArc"
                d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"
              />
            </defs>
            <circle
              cx="100"
              cy="100"
              r="98"
              fill="none"
              stroke="#D9B26A"
              strokeWidth="1.5"
            />
            <text
              fontFamily="var(--font-inter), sans-serif"
              fontWeight="600"
              fontSize="15"
              letterSpacing="4"
              fill="#D9B26A"
            >
              <textPath href="#badgeArc">
                A PROPER VILLAGE PUB · ICKLEFORD · EST. c.1762 ·
              </textPath>
            </text>
          </svg>
          <Image
            src="/images/logo.jpg"
            alt=""
            width={100}
            height={100}
            className="absolute left-1/2 top-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white object-cover"
          />
        </div>

        <p className="m-0 text-sm uppercase tracking-[0.24em] text-gold">
          Upper Green · Ickleford · Hertfordshire
        </p>

        <h1 className="m-0 flex max-w-[960px] flex-col font-display font-extrabold leading-[0.92] tracking-[-0.035em] text-[clamp(60px,10vw,150px)]">
          <span>A proper pub.</span>
          <span className="font-semibold italic text-gold">
            In a proper village.
          </span>
        </h1>

        {/* TODO: confirm with the landlord that "No chain menu" is accurate —
            the pub is operated by Stonegate. */}
        <p className="m-0 max-w-[620px] text-[clamp(18px,1.6vw,22px)] leading-relaxed text-[#F1E2E3]">
          No chain menu, no piped-in nonsense. Just the village pub on the green
          since 1762: real ale, home-cooked food, bingo nights, and a dog or two
          by the bar.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 pt-2">
          <a
            href="#book"
            className="btn bg-gold px-8 py-[18px] text-[17px] text-wine-deep hover:bg-[#e6c583]"
          >
            Book a table
          </a>
          <a
            href="#food"
            className="btn border-[1.5px] border-cream px-8 py-[18px] text-[17px] font-medium text-cream hover:bg-cream/10"
          >
            See the menu
          </a>
          <a
            href="#whatson"
            className="px-2 py-[18px] text-[17px] font-medium text-cream no-underline hover:text-gold"
          >
            What&apos;s on this week
          </a>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div
        className="relative border-t border-cream/25"
        style={{ background: 'rgba(42,8,16,0.55)' }}
      >
        <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-x-8">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col gap-1 py-[22px]">
              <span className="font-display text-[34px] font-extrabold leading-none text-gold">
                {s.value}
              </span>
              <span className="text-sm text-blush">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
