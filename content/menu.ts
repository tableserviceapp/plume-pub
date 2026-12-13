// All menu copy lives here. The landlord can edit prices, names and tags
// without touching any component. Dietary tags: GF, AGF, V, AV, VE, AVE.

export type MenuItem = {
  name: string;
  desc?: string;
  price: string;
  tags: string;
};

export const roasts = {
  price: '£16.50',
  note: 'Served with roast potatoes, a Yorkshire, gravy and seasonal veg. Gluten free available.',
  // TODO: confirm with the landlord whether roasts are Sunday-only.
  items: [
    { name: 'Roast sirloin of beef', tags: 'AGF' },
    { name: 'Half roast chicken', tags: 'AGF' },
    { name: 'Slow-braised pork shoulder', tags: 'AGF' },
    { name: 'Beetroot & butternut squash Wellington', tags: 'VE, V' },
  ] as { name: string; tags: string }[],
  addOns:
    'Add cauliflower cheese £3.50 (V) · Shropshire Blue cauliflower cheese £4.00 (AGF) · Extra Yorkshire £1.50',
};

export const smallPlates: MenuItem[] = [
  {
    name: 'Leek & potato soup',
    desc: 'Crusty bread & butter',
    price: '£6.50',
    tags: 'V, AGF',
  },
  {
    name: 'Garlic mushrooms on toast',
    desc: 'Salad garnish',
    price: '£7.50',
    tags: 'V, AVE, AGF',
  },
  {
    name: 'Smoked mackerel pâté',
    desc: 'Toast, lime marmalade, salad garnish',
    price: '£7.50',
    tags: 'AGF',
  },
  {
    name: 'Soft shell crab in tempura batter',
    desc: 'Salad garnish, sweet chilli dip',
    price: '£8.50',
    tags: 'GF',
  },
  {
    name: 'Swedish-style meatballs',
    desc: 'Spiced tomato sauce, topped with mozzarella, toasted bread',
    price: '£8.00',
    tags: '',
  },
  {
    name: 'Antipasti for two to share',
    desc: 'Cured meats, stuffed vine leaves, olives, parmesan & oil drizzle, crusty bread & butter',
    price: '£15.00',
    tags: 'AGF',
  },
];

export const mains: MenuItem[] = [
  {
    name: "Giant Yorkshire with butcher's sausages",
    desc: 'Trio of sausages, mash, seasonal veg & gravy',
    price: '£15.00',
    tags: 'AV',
  },
  {
    name: 'Beef steak slow-braised in red wine',
    desc: 'Mash & seasonal veg',
    price: '£17.90',
    tags: 'GF',
  },
  {
    name: 'Homemade steak & ale shortcrust pie',
    desc: 'Mash, seasonal veg & gravy',
    price: '£15.50',
    tags: '',
  },
  {
    name: 'Homemade fish pie',
    desc: 'Salmon, prawns & haddock, cheesy mash top, garlic bread',
    price: '£15.50',
    tags: '',
  },
  {
    name: 'Traditional lasagne',
    desc: 'Salad & garlic bread',
    price: '£15.00',
    tags: '',
  },
  {
    name: 'Mediterranean veg tartlet',
    desc: 'Spicy arrabbiata sauce, new potatoes & salad',
    price: '£15.00',
    tags: 'VE, V',
  },
];

export const sides: MenuItem[] = [
  { name: 'Pub chips', price: '£4.50', tags: '' },
  { name: 'Fries', price: '£4.50', tags: '' },
  { name: 'Bowl of roasts', price: '£5.00', tags: '' },
  { name: 'Garlic bread', price: '£4.50', tags: 'AGF' },
  { name: 'Side salad', price: '£4.50', tags: '' },
  { name: 'Onion rings', price: '£4.50', tags: 'AGF' },
  { name: 'Add cheese', price: '+£1.00', tags: 'AVE' },
];

export const dietaryKey =
  'GF Gluten free · AGF Available gluten free · V Vegetarian · AV Available vegetarian · VE Vegan · AVE Available vegan';

export const serviceChargeNote =
  'A discretionary, optional 10% service charge is added to your bill.';
