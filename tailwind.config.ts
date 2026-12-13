import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: '#6E1A26', // primary burgundy (matches the roundel logo)
          deep: '#4A0F19', // What's On band, dark surfaces
          ink: '#2A0A12', // hero base, deepest
          soft: '#84303B', // image placeholders on wine
          line: '#93434E', // borders on wine grounds
        },
        gold: '#D9B26A', // accent on dark: buttons, eyebrows, stats
        brass: '#8A6224', // eyebrow text on light grounds
        cream: '#F4EEE2', // page background
        paper: '#FFFBF3', // cards
        sand: '#E9E1D0', // alternate section background
        ink: {
          DEFAULT: '#2A1C1E', // body text
          soft: '#3F3436', // secondary text
        },
        muted: '#5A4A4C', // captions
        line: {
          DEFAULT: '#E2D8C3', // card borders
          dashed: '#D5C9B0', // dashed menu rules
          input: '#C7BBA2', // form input borders
        },
        blush: '#EAD3D5', // body text on wine
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        wrap: '1200px',
      },
      keyframes: {
        spin360: { to: { transform: 'rotate(360deg)' } },
        kenburns: {
          from: { transform: 'scale(1.03)' },
          to: { transform: 'scale(1.12)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        spin360: 'spin360 28s linear infinite',
        kenburns: 'kenburns 22s ease-in-out infinite alternate',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
