import type { Metadata } from 'next';
import Link from 'next/link';
import { pub } from '@/content/contact';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'How The Plume of Feathers, Ickleford handles the details you send through the booking form.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <main className="py-24">
      <div className="wrap flex max-w-[760px] flex-col gap-5">
        <h1 className="m-0 font-display text-[clamp(32px,5vw,48px)] font-semibold text-wine">
          Privacy
        </h1>
        <p className="m-0 leading-relaxed text-ink-soft">
          This site is the website of {pub.name}, Upper Green, Ickleford, Hitchin{' '}
          {pub.address.postcode}. We keep things simple.
        </p>

        <h2 className="m-0 mt-4 font-display text-2xl text-wine">
          The booking form
        </h2>
        <p className="m-0 leading-relaxed text-ink-soft">
          When you send a table request we collect your name, phone number,
          email address and the details of your booking. We use them only to
          contact you about that request and to manage your table. The request
          is sent to the pub by email. We don&apos;t sell your details or use
          them for marketing.
        </p>

        <h2 className="m-0 mt-4 font-display text-2xl text-wine">
          Tracking
        </h2>
        <p className="m-0 leading-relaxed text-ink-soft">
          We don&apos;t run analytics or advertising trackers on this site, and
          we don&apos;t set tracking cookies.
        </p>

        <h2 className="m-0 mt-4 font-display text-2xl text-wine">
          Getting in touch
        </h2>
        <p className="m-0 leading-relaxed text-ink-soft">
          To ask what we hold about you, or to have it removed, email{' '}
          <a href={`mailto:${pub.email}`} className="font-semibold text-wine">
            {pub.email}
          </a>{' '}
          or call{' '}
          <a href={pub.phoneHref} className="font-semibold text-wine">
            {pub.phone}
          </a>
          .
        </p>

        <p className="m-0 mt-6">
          <Link href="/" className="font-semibold text-wine">
            ← Back to the pub
          </Link>
        </p>
      </div>
    </main>
  );
}
