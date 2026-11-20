# WOW POTATO — Frontend (Next.js App Router + Tailwind CSS + JavaScript)

Franchise-recruitment + brand + menu website. Next.js 16 (App Router), React 19, Tailwind CSS 3, Framer Motion. Migrated from React + Vite + React Router; UI and behavior unchanged.

## Run it
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build -> .next/
npm run start     # serve the production build
```

## Pages
`/` Home · `/story` · `/why-wow` · `/menu` (category filter + detail popup) · `/stores` (search + map) ·
`/franchise` · `/franchise/apply` (5-step form) · `/international` · `/events` (booking form) ·
`/news` (+ `/news/:slug`) · `/contact` · `/privacy` · `/terms`

## Where to edit things
| What | File |
|---|---|
| Copy, nav, steps, formats, stats, contact info | `src/data/content.js` |
| Menu items (add `image: '/images/x.jpg'` for photos) | `src/data/menu.js` |
| Stores (address, hours, phone) | `src/data/stores.js` |
| News articles | `src/data/news.js` |
| Brand colors / fonts / animations | `tailwind.config.mjs` |
| Fry box illustration (swap for a photo) | `src/components/FryBox.jsx` |

Put photos/logo in `public/` and reference them as `/name.jpg`.

## Project structure (Next.js)
- `src/app/` — routes (one `page.js` per URL), `layout.js`, `globals.css`, `loading.js`, `error.js`, `not-found.js`
- `src/views/` — page components (formerly `src/pages/`; renamed to avoid Next's Pages Router folder)
- `src/components/` — shared UI; `components/layout/SiteShell.jsx` holds header/footer + page transitions
- `src/lib/` — `config.js` (env), `api.js`, `auth.js`, `analytics.js`


## Waiting on management (placeholders already in place)
- `STATS` in `content.js`: items with `approved: false` show "XXX / pending approval". Set `approved: true` once management approves the numbers.
- Store sizes show `X m²` and investment shows "Contact us" (`FORMATS` in `content.js`).
- Menu, store addresses/hours, news and legal pages are SAMPLE content.

## Analytics (GA4)
1. Add the gtag snippet to `src/app/layout.js` using `next/script` with your Measurement ID (or use GTM — events go to `dataLayer`).
2. Events fired (see `src/lib/analytics.js`): `franchise_cta_click {location}`, `application_started`,
   `application_step_completed {step, step_name}`, `application_submitted`, `event_booking_submitted`, `store_selected`.
3. Mark `application_submitted` as a conversion in GA4.

## Connecting the backend
By default forms use a mock API that saves to `localStorage` (key `wp_mock_WP` / `wp_mock_EV`).
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL`. (Staff login uses `POST {API}/auth/login`; after login it redirects to `?from=<path>` if present.) The frontend then POSTs JSON to:
- `POST {API}/franchise-leads` → returns `{ "id": "..." }`
- `POST {API}/event-bookings`  → returns `{ "id": "..." }`

Lead payload fields: fullName, company, position, email, phone, country, city, currentBusiness, fbExperience,
existingStores, yearsInBusiness, investment, territoryCountry, territoryCity, stores, message, consent.

## Deploy
Any Node host or Vercel (zero config). No SPA rewrites are needed: Next.js serves every route itself.
Set `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SITE_URL` in the host's environment settings.
