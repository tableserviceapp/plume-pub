# The Plume of Feathers, Ickleford

The production website for **The Plume of Feathers** — a Grade II listed village
pub on Upper Green, Ickleford, Hitchin, Hertfordshire SG5 3YD.

Built with Next.js (App Router) + TypeScript + Tailwind CSS. The 3D pub dog
"Mable" and her mini-game use three.js. The map uses OpenStreetMap via Leaflet
(no API key). Booking emails go through Resend.

## Run locally

```bash
pnpm install
cp .env.example .env      # fill in values as needed (all optional for dev)
pnpm dev                  # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm format`.

## Where to edit the words and numbers

Everything the pub might change lives in [`content/`](content/) as plain TypeScript
— no need to touch any component:

| File | What's in it |
|---|---|
| `content/menu.ts` | Roasts, small plates, mains, sides, dietary key, service charge note |
| `content/events.ts` | Bingo, disco bingo, darts, live music, food nights, quiz |
| `content/ales.ts` | The three regular cask ales and the guest pump |
| `content/hours.ts` | Opening hours (per day) and food serving times |
| `content/contact.ts` | Address, phone, email, socials |
| `content/mable.ts` | Mable's canned chat answers |

Anything not yet confirmed is marked `TODO` and shows as a visible placeholder
(e.g. `[BINGO DAY]`) on the live site, so it's obvious what still needs filling in.

## Swapping photos

Photos live in [`public/images/`](public/images/). Replace a file with one of the
same name (and roughly the same shape) to swap it:
`frontage.jpg`, `roast.jpg`, `burger.jpg`, `chop.jpg`, `mable.jpg`, `logo.jpg`.
The "Our story" and "beer garden" photos are still labelled placeholders in the
layout — add the images and wire them into `components/OurStory.tsx` /
`components/Garden.tsx` when they arrive.

## Dropping in the Higgsfield Mable model

The game will use a real GLB model of Mable if one is present at
`public/models/mable.glb`. Drop the file in and it loads automatically
(normalised to ~3.2 units, with a procedural hop and waddle). With no file, the
game falls back to the built-in sphere puppy from `lib/buildPuppy.ts`.

## Environment variables

See [`.env.example`](.env.example). All are optional in development.

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap, OG image (no trailing slash) |
| `RESEND_API_KEY` | Resend key for booking emails. Missing → bookings are logged and the form still succeeds |
| `BOOKING_TO_EMAIL` | Where booking requests are sent (defaults to the pub's Gmail) |
| `BOOKING_FROM_EMAIL` | Verified "from" address on a domain you've set up in Resend |
| `MABLE_AI_ENABLED` | `false` by default — keeps Mable on canned answers. The AI path is stubbed in `app/api/mable/route.ts` |
| `ANTHROPIC_API_KEY` | Only needed if `MABLE_AI_ENABLED=true` |

## Deployment (Vercel)

1. Production deploys from `main`.
2. Set `NEXT_PUBLIC_SITE_URL` (and any Resend vars) in the Vercel project.
3. Point the custom domain at Vercel:
   - apex `A` → `76.76.21.21`
   - `www` `CNAME` → `cname.vercel-dns.com`
   - Set an apex → www (or www → apex) redirect in Vercel.
4. In Resend, verify the sending domain (SPF/DKIM) so booking emails don't land
   in spam, and set `BOOKING_FROM_EMAIL` to an address on that domain.

## Still needed from the pub (TODOs)

These are all marked `TODO` in the code and shown as placeholders on the site:

- **Opening hours** Monday–Saturday (only Sunday, 12pm–10:30pm, is confirmed), plus food serving times — `content/hours.ts`.
- **Bingo** night day, and confirmation of the 7pm / £12 / 8:30pm figures (from a poster) — `content/events.ts`.
- **Disco bingo** date, ticket price and start time — `content/events.ts`.
- **Live music** night, time and the next act — `content/events.ts`.
- **Food themed nights** themes — `content/events.ts`.
- **Guest ale** currently on the pump — `content/ales.ts`.
- **Facebook** page URL — `content/contact.ts`.
- **Photos**: the bar, fireside, beer garden, and a high-res frontage (the supplied one is only 490px wide and is used large with a heavy tint).
- **Confirm** the "No chain menu" line (the pub is operated by Stonegate) and whether roasts are Sunday-only.

Never fabricate reviews, ratings, awards, prices or events — fill these in only
once the pub confirms them.
