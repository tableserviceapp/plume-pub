import MapEmbed from './MapEmbed';
import { pub } from '@/content/contact';
import { displayRows, rowLabel } from '@/content/hours';

export default function FindUs() {
  return (
    <section id="visit" className="py-24">
      <div className="wrap flex flex-wrap gap-12">
        <div className="flex flex-[1_1_360px] flex-col gap-7">
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-brass">
              Find us
            </p>
            <h2 className="m-0 font-display text-[clamp(32px,4.5vw,44px)] font-semibold leading-tight text-wine">
              On the green.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-semibold text-wine">Address</span>
              <span className="leading-relaxed text-ink-soft">
                {pub.address.line1}
                <br />
                {pub.address.line2}
                <br />
                {pub.address.region} {pub.address.postcode}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-semibold text-wine">Call</span>
              <a href={pub.phoneHref} className="leading-relaxed">
                {pub.phone}
              </a>
              <a
                href={`mailto:${pub.email}`}
                className="break-all leading-relaxed"
              >
                {pub.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-semibold text-wine">Opening hours</span>
            {/* TODO: Mon–Sat hours — only Sunday is confirmed. */}
            {displayRows.map((row, i) => (
              <div
                key={row.label}
                className={`flex justify-between py-2 ${
                  i < displayRows.length - 1 ? 'border-b border-[#DDD2BC]' : ''
                }`}
              >
                <span>{row.label}</span>
                <span>{rowLabel(row.days)}</span>
              </div>
            ))}
          </div>
        </div>

        <MapEmbed />
      </div>
    </section>
  );
}
