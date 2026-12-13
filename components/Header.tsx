'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { pub } from '@/content/contact';

const navLinks = [
  { href: '/#food', label: 'Menu' },
  { href: '/#whatson', label: "What's on" },
  { href: '/#ales', label: 'On tap' },
  { href: '/#garden', label: 'Garden' },
  { href: '/#visit', label: 'Find us' },
  { href: '/#mable', label: 'Ask Mable' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock scroll while the full-screen mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="relative z-50 bg-wine text-cream">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-[18px]">
        <Link
          href="/#top"
          className="flex items-center gap-3 text-cream no-underline"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo.jpg"
            alt="The Plume of Feathers logo"
            width={60}
            height={60}
            priority
            className="h-[60px] w-[60px] rounded-full bg-white object-cover"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[22px] font-semibold">
              {pub.name}
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-gold">
              {pub.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-6 text-[15px] lg:flex"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-cream no-underline hover:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#book"
            className="btn bg-gold px-5 py-3 text-wine hover:bg-[#e6c583]"
          >
            Book a table
          </Link>
        </nav>

        {/* Mobile controls — Book button always visible */}
        <div className="flex items-center gap-3 lg:hidden">
          <Link
            href="/#book"
            className="btn bg-gold px-4 py-2.5 text-sm text-wine"
            onClick={() => setOpen(false)}
          >
            Book a table
          </Link>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/40"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      {open && (
        <div className="fixed inset-0 top-[96px] z-40 flex flex-col gap-2 bg-wine px-6 py-8 text-cream lg:hidden">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-cream/15 py-4 font-display text-2xl text-cream no-underline"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#book"
            onClick={() => setOpen(false)}
            className="btn mt-4 bg-gold py-4 text-lg text-wine"
          >
            Book a table
          </Link>
        </div>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
