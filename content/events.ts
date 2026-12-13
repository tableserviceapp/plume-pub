// What's-on data. Anything the landlord should confirm or fill in is marked
// TODO and still renders as a visible placeholder in the UI. Events with a real
// `date` (ISO yyyy-mm-dd) auto-hide once they're in the past, and feed the
// JSON-LD Event schema in the layout.

export const TODO = 'TODO' as const;

export type Figure = { value: string; label: string };

// --- Feature card 1: Bingo night -------------------------------------------
// TODO: confirm the day, and that these figures (7pm / £12 / 8:30pm) are
// current — they were read off a poster.
export const bingo = {
  day: TODO, // e.g. 'Thursdays'
  blurb:
    'Proper pub bingo with cash and prizes. Get dinner in first, then dabbers at the ready.',
  figures: [
    { value: '7pm', label: 'Books on sale' },
    { value: '£12', label: 'Per book' },
    { value: '8:30pm', label: 'Eyes down' },
  ] as Figure[],
};

// --- Feature card 2: Disco bingo --------------------------------------------
// TODO: disco bingo date, ticket price and start time.
export const discoBingo = {
  date: TODO,
  price: TODO,
  time: TODO,
  blurb:
    'Bingo with the lights down and the music up. Singalong rounds, silly prizes, fancy dress encouraged. The loudest night of the month.',
};

// --- Smaller cards ----------------------------------------------------------
export const darts = {
  when: 'Any time',
  blurb:
    'Our auto-scoring board does the maths for you. Play classic 501 or party games with the whole table. No experience needed.',
};

// TODO: live music night/time and the next act.
export const liveMusic = {
  day: TODO,
  time: TODO,
  act: TODO,
  blurb: 'Local bands and acoustic acts in the bar.',
};

// TODO: the themes for the monthly food nights.
export const foodNights = {
  day: TODO,
  themes: [TODO, TODO] as string[],
  blurb: 'A different theme every month. Set menu, booking recommended.',
};

// Given on the prototype poster — a real dated event.
export const quiz = {
  date: '2026-12-20',
  time: '7pm',
  label: 'Sunday 20 December · 7pm',
  blurb:
    'Get a team together and book a table for dinner before the questions start.',
};

// --- Dated events for JSON-LD / auto-hide -----------------------------------
export type DatedEvent = {
  name: string;
  date: string; // ISO yyyy-mm-dd
  time: string; // human label, e.g. '7pm'
  description: string;
};

const allDatedEvents: DatedEvent[] = [
  {
    name: 'Quiz night',
    date: quiz.date,
    time: quiz.time,
    description: quiz.blurb,
  },
  // Disco bingo joins here automatically once discoBingo.date is a real date.
  ...(discoBingo.date !== TODO
    ? [
        {
          name: 'Disco bingo',
          date: discoBingo.date,
          time: discoBingo.time === TODO ? '' : discoBingo.time,
          description: discoBingo.blurb,
        },
      ]
    : []),
];

/** Dated events still to come (today included), oldest first. */
export function upcomingDatedEvents(now: Date = new Date()): DatedEvent[] {
  const today = now.toISOString().slice(0, 10);
  return allDatedEvents
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}
