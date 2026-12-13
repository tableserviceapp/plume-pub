// Opening hours. Only Sunday is confirmed. Every other day is TODO and shows
// as a visible placeholder until the landlord confirms. Confirmed days feed the
// JSON-LD openingHoursSpecification in the layout.

export type DayHours = {
  // 24h 'HH:MM' strings, or null when not yet confirmed (TODO).
  opens: string | null;
  closes: string | null;
};

// Schema.org day names, Monday → Sunday.
export const dayNames = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type DayName = (typeof dayNames)[number];

// TODO: Monday–Saturday opening hours.
export const hours: Record<DayName, DayHours> = {
  Monday: { opens: null, closes: null },
  Tuesday: { opens: null, closes: null },
  Wednesday: { opens: null, closes: null },
  Thursday: { opens: null, closes: null },
  Friday: { opens: null, closes: null },
  Saturday: { opens: null, closes: null },
  Sunday: { opens: '12:00', closes: '22:30' }, // confirmed
};

// TODO: food serving times (kitchen hours), e.g. 'Sun 12–8pm'.
export const foodServingTimes: string | null = null;

const PLACEHOLDER = 'To be confirmed — call 01462 455953';

/** '12pm', '10:30pm', etc. from a 24h 'HH:MM'. */
function fmt(t: string): string {
  const [hStr, mStr] = t.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  const period = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${h12}${period}` : `${h12}:${mStr}${period}`;
}

/** Human label for a day, e.g. '12pm – 10:30pm' or the placeholder. */
export function hoursLabel(day: DayName): string {
  const d = hours[day];
  if (!d.opens || !d.closes) return PLACEHOLDER;
  return `${fmt(d.opens)} – ${fmt(d.closes)}`;
}

// Grouped rows for the Find-us table, matching the prototype layout.
export const displayRows: { label: string; days: DayName[] }[] = [
  { label: 'Monday', days: ['Monday'] },
  { label: 'Tuesday – Thursday', days: ['Tuesday', 'Wednesday', 'Thursday'] },
  { label: 'Friday – Saturday', days: ['Friday', 'Saturday'] },
  { label: 'Sunday', days: ['Sunday'] },
];

/**
 * A grouped row's label. If every day in the group shares the same confirmed
 * hours we show them; otherwise the placeholder.
 */
export function rowLabel(days: DayName[]): string {
  const labels = days.map(hoursLabel);
  return labels.every((l) => l === labels[0]) ? labels[0] : PLACEHOLDER;
}

/** Confirmed days only, as schema.org openingHoursSpecification entries. */
export function openingHoursSpecification() {
  return dayNames
    .filter((d) => hours[d].opens && hours[d].closes)
    .map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${d}`,
      opens: hours[d].opens,
      closes: hours[d].closes,
    }));
}
