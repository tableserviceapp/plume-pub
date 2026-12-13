// Single source of truth for name, address, contact details and socials.

export const pub = {
  name: 'The Plume of Feathers',
  tagline: 'Ickleford · Est. c.1762',
  established: 'c.1762',

  address: {
    line1: 'Upper Green',
    line2: 'Ickleford, Hitchin',
    region: 'Hertfordshire',
    postcode: 'SG5 3YD',
    country: 'GB',
  },

  geo: { lat: 51.9716, lng: -0.2806 },

  // Phone shown as text + used for tel: links (digits only for the href).
  phone: '01462 455953',
  phoneHref: 'tel:+441462455953',
  phoneIntl: '+44 1462 455953',

  email: 'plumeoffeathers.ickleford@gmail.com',

  socials: {
    instagram: 'https://www.instagram.com/theplumeoffeathers_ickleford/',
    instagramHandle: '@theplumeoffeathers_ickleford',
    // TODO: Facebook page URL ("The Plume of Feathers Ickleford").
    facebook: null as string | null,
    facebookLabel: 'The Plume of Feathers Ickleford',
  },

  operator: 'A Stonegate pub',
} as const;

export const addressOneLine =
  'Upper Green, Ickleford, Hitchin, Hertfordshire SG5 3YD';
