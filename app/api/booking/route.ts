import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { bookingSchema, MAX_PARTY_SELF_SERVE } from '@/lib/booking';
import { pub } from '@/content/contact';

export const runtime = 'nodejs';

// --- simple in-memory rate limit (per IP) ----------------------------------
// Good enough for v1 on a single instance. Swap for a shared store if the app
// ever scales horizontally.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for');
  return xff?.split(',')[0]?.trim() || 'unknown';
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid booking' }, { status: 400 });
  }
  const b = parsed.data;

  // Honeypot — a filled "company" field means a bot. Pretend success.
  if (b.company) {
    return NextResponse.json({ ok: true });
  }

  // Parties of 10+ should phone the pub; the UI blocks this, but guard anyway.
  if (b.guests > MAX_PARTY_SELF_SERVE) {
    return NextResponse.json(
      { error: 'Please call us for parties of 10 or more' },
      { status: 400 }
    );
  }

  const toEmail = process.env.BOOKING_TO_EMAIL || pub.email;
  const fromEmail =
    process.env.BOOKING_FROM_EMAIL || 'bookings@plumeoffeathers.co.uk';
  const apiKey = process.env.RESEND_API_KEY;

  const summary = [
    `Name: ${b.name}`,
    `Phone: ${b.phone}`,
    `Email: ${b.email}`,
    `Date: ${b.date}`,
    `Time: ${b.time}`,
    `Guests: ${b.guests}`,
    `Seating: ${b.seating}`,
    b.notes ? `Notes: ${b.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  // No key configured: log server-side and still succeed (keeps dev working).
  if (!apiKey) {
    console.info('[booking] (no RESEND_API_KEY — logged only)\n' + summary);
    return NextResponse.json({ ok: true, logged: true });
  }

  const resend = new Resend(apiKey);

  try {
    // 1) Alert the pub.
    await resend.emails.send({
      from: `Plume bookings <${fromEmail}>`,
      to: [toEmail],
      replyTo: b.email,
      subject: `Table request: ${b.name}, ${b.guests} on ${b.date} ${b.time}`,
      text: `New booking request from the website:\n\n${summary}\n\nThis is a request — confirm with the guest by phone or email.`,
    });

    // 2) Reassure the guest.
    await resend.emails.send({
      from: `${pub.name} <${fromEmail}>`,
      to: [b.email],
      subject: `We've got your table request — ${pub.name}`,
      text:
        `Hi ${b.name},\n\n` +
        `Thanks, we've got your request for ${b.guests} on ${b.date} at ${b.time} (${b.seating}). ` +
        `The team will confirm by phone or email — you're not booked until they do.\n\n` +
        `Need us sooner? Call ${pub.phone}.\n\n` +
        `${pub.name}\nUpper Green, Ickleford, Hitchin ${pub.address.postcode}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[booking] email send failed', err);
    return NextResponse.json({ error: 'Send failed' }, { status: 502 });
  }
}
