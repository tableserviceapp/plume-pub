// What's on the bar. Three regulars and a rotating guest.

export type Ale = {
  name: string;
  abv: string; // e.g. '4.0% · Session bitter'
  note: string;
};

export const regularAles: Ale[] = [
  {
    name: "Sharp's Doom Bar",
    abv: '4.0% · Session bitter',
    note: 'Amber, smooth and easy. The safe bet.',
  },
  {
    name: 'Greene King Abbot',
    abv: '5.0% · Premium bitter',
    note: 'Rich and malty. One for a cold night.',
  },
  {
    name: 'Otter Bitter',
    abv: '3.6% · Session bitter',
    note: 'Light, hoppy, all-afternoon drinking.',
  },
];

// TODO: the current guest ale. Shown on the gold "guest pump" card.
export const guestAle = 'TODO';
