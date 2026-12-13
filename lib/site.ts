// Site-wide constants derived from the environment.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.plumeoffeathers.co.uk'
).replace(/\/$/, '');

export const SITE_NAME = 'The Plume of Feathers, Ickleford';

export const SITE_DESCRIPTION =
  'A proper village pub on the green in Ickleford, near Hitchin. Sunday roasts, home-cooked food, real ale, bingo nights and a dog by the bar. Dogs & kids welcome.';
