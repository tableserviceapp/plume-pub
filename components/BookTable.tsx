'use client';

import { useState } from 'react';
import { MAX_PARTY_SELF_SERVE, bookingSchema } from '@/lib/booking';
import { pub } from '@/content/contact';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Errors = Partial<Record<string, string>>;

const fieldClass =
  'h-12 rounded border border-line-input bg-paper px-3 font-sans text-ink';
const labelClass =
  'flex flex-col gap-1.5 text-sm font-medium text-ink';

export default function BookTable() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [guests, setGuests] = useState(2);
  const [serverError, setServerError] = useState('');

  const bigParty = guests >= MAX_PARTY_SELF_SERVE + 1;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (bigParty || status === 'submitting') return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get('name') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      email: String(fd.get('email') ?? ''),
      date: String(fd.get('date') ?? ''),
      time: String(fd.get('time') ?? ''),
      guests: Number(fd.get('guests') ?? 0),
      seating: String(fd.get('seating') ?? 'No preference'),
      notes: String(fd.get('notes') ?? ''),
      company: String(fd.get('company') ?? ''),
    };

    const parsed = bookingSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('submitting');
    setServerError('');

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setGuests(2);
      } else if (res.status === 429) {
        setStatus('error');
        setServerError('Too many requests just now — please try again shortly.');
      } else {
        setStatus('error');
        setServerError('Something went wrong. Please call us on ' + pub.phone + '.');
      }
    } catch {
      setStatus('error');
      setServerError('Something went wrong. Please call us on ' + pub.phone + '.');
    }
  }

  return (
    <section id="book" className="bg-wine py-24 text-cream">
      <div className="wrap flex flex-wrap items-start gap-14">
        <div className="flex flex-[1_1_360px] flex-col gap-4">
          <p className="m-0 text-[13px] uppercase tracking-[0.2em] text-gold">
            Book a table
          </p>
          <h2 className="m-0 font-display text-[clamp(32px,4.5vw,44px)] font-semibold leading-tight">
            Save yourself a seat.
          </h2>
          <p className="m-0 text-[17px] leading-relaxed text-blush">
            Sundays fill up fast. Walk-ins always welcome when there&apos;s room.
            Parties of 10+, give us a ring on{' '}
            <a href={pub.phoneHref} className="text-gold">
              {pub.phone}
            </a>
            .
          </p>
          <p className="m-0 text-sm text-blush/80">
            This sends a booking <strong>request</strong>. The team will confirm
            by phone or email — you&apos;re not booked until they do.
          </p>
        </div>

        {status === 'success' ? (
          <div className="flex flex-[1_1_520px] flex-col gap-3 rounded-md bg-cream p-8 text-ink">
            <h3 className="m-0 font-display text-[28px] text-wine">
              Thanks, we&apos;ve got your request.
            </h3>
            <p className="m-0 leading-relaxed text-ink-soft">
              The team will confirm by phone or email shortly. If it&apos;s for
              today or you need a quick answer, give us a ring on{' '}
              <a href={pub.phoneHref} className="font-semibold text-wine">
                {pub.phone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="btn mt-2 self-start bg-wine px-6 py-3 text-cream"
            >
              Make another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="grid flex-[1_1_520px] grid-cols-1 gap-4 rounded-md bg-cream p-8 text-ink sm:grid-cols-2"
          >
            <label className={labelClass}>
              Name
              <input name="name" type="text" autoComplete="name" className={fieldClass} />
              {errors.name && <Err>{errors.name}</Err>}
            </label>
            <label className={labelClass}>
              Phone
              <input name="phone" type="tel" autoComplete="tel" className={fieldClass} />
              {errors.phone && <Err>{errors.phone}</Err>}
            </label>
            <label className={labelClass}>
              Email
              <input name="email" type="email" autoComplete="email" className={fieldClass} />
              {errors.email && <Err>{errors.email}</Err>}
            </label>
            <label className={labelClass}>
              Guests
              <input
                name="guests"
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className={fieldClass}
              />
              {errors.guests && <Err>{errors.guests}</Err>}
            </label>
            <label className={labelClass}>
              Date
              <input name="date" type="date" className={fieldClass} />
              {errors.date && <Err>{errors.date}</Err>}
            </label>
            <label className={labelClass}>
              Time
              <input name="time" type="time" className={fieldClass} />
              {errors.time && <Err>{errors.time}</Err>}
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Inside or garden?
              <select name="seating" defaultValue="No preference" className={fieldClass}>
                <option>Inside</option>
                <option>Garden</option>
                <option>No preference</option>
              </select>
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              Notes (optional)
              <textarea
                name="notes"
                rows={3}
                placeholder="Highchairs, dietary needs, a dog, a birthday…"
                className="rounded border border-line-input bg-paper p-3 font-sans text-ink"
              />
            </label>

            {/* Honeypot — hidden from people, catches bots. */}
            <div aria-hidden="true" className="hidden">
              <label>
                Company
                <input name="company" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {bigParty ? (
              <p className="m-0 rounded bg-sand p-4 text-sm text-ink sm:col-span-2">
                For parties of 10 or more, please give us a ring on{' '}
                <a href={pub.phoneHref} className="font-semibold text-wine">
                  {pub.phone}
                </a>{' '}
                so we can look after you properly.
              </p>
            ) : (
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn col-span-full h-[52px] bg-wine text-base text-cream disabled:opacity-60"
              >
                {status === 'submitting' ? 'Sending…' : 'Request booking'}
              </button>
            )}

            {status === 'error' && (
              <p
                role="alert"
                className="m-0 text-sm font-medium text-wine sm:col-span-2"
              >
                {serverError}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

function Err({ children }: { children: React.ReactNode }) {
  return (
    <span role="alert" className="text-[13px] font-medium text-wine">
      {children}
    </span>
  );
}
