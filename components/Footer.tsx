import Image from 'next/image';
import Link from 'next/link';
import { pub } from '@/content/contact';

export default function Footer() {
  return (
    <footer className="bg-wine-deep text-blush">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm">
        <span className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full bg-white object-cover"
          />
          <span className="font-display text-lg text-cream">{pub.name}</span>
        </span>

        <nav className="flex flex-wrap gap-5" aria-label="Footer">
          {pub.socials.facebook ? (
            <a href={pub.socials.facebook} className="text-blush hover:text-gold">
              Facebook: {pub.socials.facebookLabel}
            </a>
          ) : (
            // TODO: add the Facebook page URL to content/contact.ts.
            <span className="text-blush/70">
              Facebook: {pub.socials.facebookLabel}
            </span>
          )}
          <a
            href={pub.socials.instagram}
            className="text-blush hover:text-gold"
            rel="me"
          >
            Instagram {pub.socials.instagramHandle}
          </a>
          <Link href="/privacy" className="text-blush hover:text-gold">
            Privacy
          </Link>
        </nav>

        <span>{pub.operator} · Please drink responsibly</span>
      </div>
    </footer>
  );
}
