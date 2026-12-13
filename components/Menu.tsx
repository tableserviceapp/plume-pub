import Image from 'next/image';
import {
  dietaryKey,
  mains,
  roasts,
  serviceChargeNote,
  sides,
  smallPlates,
  type MenuItem,
} from '@/content/menu';

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-brass">
      {children}
    </p>
  );
}

function ColumnItem({ item }: { item: MenuItem }) {
  return (
    <div className="flex flex-col gap-1 border-b border-dashed border-line-dashed pb-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-base font-semibold">{item.name}</span>
        <span className="whitespace-nowrap font-semibold text-wine">
          {item.price}
        </span>
      </div>
      {(item.desc || item.tags) && (
        <span className="text-sm leading-normal text-muted">
          {item.desc}{' '}
          {item.tags && (
            <span className="font-semibold text-brass">{item.tags}</span>
          )}
        </span>
      )}
    </div>
  );
}

export default function Menu() {
  return (
    <section id="food" className="py-24">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex max-w-[640px] flex-col gap-3">
            <Eyebrow>The menu</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(32px,5vw,48px)] font-semibold leading-tight text-wine">
              Homemade pies, proper roasts, and plates worth sharing.
            </h2>
          </div>
          <a
            href="#book"
            className="btn bg-wine px-7 py-4 text-cream hover:bg-wine-deep"
          >
            Book a table
          </a>
        </div>

        {/* Roast feature panel.
            TODO: confirm whether roasts are Sunday-only. */}
        <div className="flex flex-wrap overflow-hidden rounded-lg bg-wine text-cream">
          <div className="relative min-h-[380px] max-h-[560px] flex-[1_1_420px]">
            <Image
              src="/images/roast.jpg"
              alt="Roast dinner with a giant Yorkshire pudding, roast potatoes, gravy and seasonal veg"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="box-border flex flex-[1_1_460px] flex-col gap-[18px] p-11">
            <span className="text-[13px] uppercase tracking-[0.2em] text-gold">
              The main event
            </span>
            <h3 className="m-0 font-display text-[40px] font-semibold leading-tight">
              Traditional roasts, all {roasts.price}
            </h3>
            <p className="m-0 text-base leading-relaxed text-blush">
              {roasts.note}
            </p>
            <div className="flex flex-col gap-2.5">
              {roasts.items.map((r) => (
                <div
                  key={r.name}
                  className="flex justify-between gap-4 border-b border-wine-line pb-2.5 text-[17px]"
                >
                  <span className="font-display font-semibold">{r.name}</span>
                  <span className="whitespace-nowrap text-[13px] text-gold">
                    {r.tags}
                  </span>
                </div>
              ))}
            </div>
            <p className="m-0 text-[15px] leading-relaxed text-blush">
              {roasts.addOns}
            </p>
          </div>
        </div>

        {/* Photo strip */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          <figure className="m-0 flex flex-col gap-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src="/images/burger.jpg"
                alt="Stacked burger with fries, coleslaw and salad, loaded fries behind"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-muted">
              Burgers, loaded fries and sharing boards
            </figcaption>
          </figure>
          <figure className="m-0 flex flex-col gap-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
              <Image
                src="/images/chop.jpg"
                alt="Chargrilled pork chop with fries and dressed salad"
                fill
                sizes="(max-width: 700px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-sm text-muted">
              Off the grill, with fries and salad
            </figcaption>
          </figure>
        </div>

        {/* Three columns */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-6">
          <div className="flex flex-col gap-4 rounded-lg border border-line bg-paper p-8">
            <h3 className="m-0 font-display text-[28px] text-wine">
              Small plates
            </h3>
            {smallPlates.map((i) => (
              <ColumnItem key={i.name} item={i} />
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-line bg-paper p-8">
            <h3 className="m-0 font-display text-[28px] text-wine">Mains</h3>
            {mains.map((i) => (
              <ColumnItem key={i.name} item={i} />
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 rounded-lg border border-line bg-paper p-8">
              <h3 className="m-0 font-display text-[28px] text-wine">Sides</h3>
              {sides.map((i) => (
                <div
                  key={i.name}
                  className="flex justify-between gap-3 text-[15px]"
                >
                  <span>
                    {i.name}{' '}
                    {i.tags && (
                      <span className="text-[13px] font-semibold text-brass">
                        {i.tags}
                      </span>
                    )}
                  </span>
                  <span className="font-semibold">{i.price}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 rounded-lg bg-sand p-7 text-sm leading-relaxed text-ink-soft">
              <span className="font-semibold text-wine">
                Dietary requirements
              </span>
              <span>Mention them to one of the team when you order.</span>
              <span>{dietaryKey}</span>
              <span className="text-[13px] text-muted">{serviceChargeNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
