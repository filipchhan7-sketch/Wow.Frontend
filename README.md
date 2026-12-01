# WOW POTATO — Frontend

Franchise-recruitment, brand and menu website for WOW POTATO.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 3 · CSS Modules · Framer Motion · `next/image` · `next/font`.
The backend (Spring Boot) is a separate project and is **not** part of this repository.

## Quick start

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |

## Pages

`/` (redirects to `/menu`) · `/home` · `/story` · `/menu` · `/stores` · `/franchise` · `/franchise/apply` ·
`/international` · `/events` · `/news` · `/news/[slug]` · `/contact` · `/privacy` · `/terms` · `/login` · `/admin`

`/login` and `/admin` are marked `noindex` and are disallowed in `robots.txt`. `/admin` is currently a UI preview with sample data and no access guard (as in the original app).

## Folder structure

```
src/
  app/                  Routes (one page.tsx per URL), layout, error/not-found, sitemap.ts, robots.ts, globals.css
  components/
    layout/             Navbar, Footer, Logo, SiteShell (header/footer + page transitions), FrozenRoute
    ui/                 Button, Field, PageHeader, SectionTitle, Reveal, EmojiIcon, FeatureCard
    common/             NavLink, FinalCTA, JsonLd, NotFoundContent
  features/             One folder per feature: components/, data/, services/, types/
    home/ story/ menu/ stores/ franchise/ events/ news/ contact/ legal/ auth/ admin/
  services/             api.ts (HTTP client + mock mode), auth.service.ts
  constants/content.ts  Site copy: contact details, navigation, steps, formats, stats...
  lib/                  config.ts (env), analytics.ts, seo.ts (metadata helper)
  types/                Shared types (content, api, auth)
  styles/variables.css  Brand design tokens (colours as RGB triplets)
  utils/                Small helpers (date format)
public/images/          Photos and logos (paths are unchanged from the original site)
```

Components are **Server Components by default**. `'use client'` is only used where interactivity needs it
(navbar, forms, search/filters, carousel, admin, animations that use hooks).

## Where to edit things

| What | File |
|---|---|
| Copy, navigation, steps, formats, stats, contact details | `src/constants/content.ts` |
| Menu items | `src/features/menu/data/menu.ts` (photos for the menu page: `PHOTOS` in `MenuPage.tsx`) |
| Stores (address, hours, phone, map links) | `src/features/stores/data/stores.ts` |
| News articles | `src/features/news/data/news.ts` |
| Brand colours | `src/styles/variables.css` (used by `tailwind.config.ts`) |
| Fonts, animations, shadows | `tailwind.config.ts`, `src/app/layout.tsx` |
| Per-page title and description | the `metadata` export in `src/app/<route>/page.tsx` |

Put photos in `public/images/` and reference them as `/images/name.png`.

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the Spring Boot API, no trailing slash, e.g. `https://api.wowpotato.com`. **Empty = demo mode** (forms save to `localStorage`, demo login). |
| `NEXT_PUBLIC_SITE_URL` | Public URL of this website (canonical URLs, Open Graph, sitemap, robots). Must be your real domain in production. |

`NEXT_PUBLIC_*` values are embedded in the browser bundle at **build time**. Never put secrets in them, and rebuild after changing them.

## Connecting the Spring Boot backend

With `NEXT_PUBLIC_API_URL` set, the site sends JSON (`Content-Type: application/json`) to:

| Request | Used by | Success response |
|---|---|---|
| `POST {API}/franchise-leads` | Franchise inquiry (`/franchise/apply`) | `{ "id": "..." }` |
| `POST {API}/event-bookings` | Event booking form (`/events`) | `{ "id": "..." }` |
| `POST {API}/auth/login` | Staff login (`/login`) | `{ "token": "...", "name": "..." }` (401/403 = wrong credentials) |

Field names are defined in `src/features/franchise/types/index.ts`, `src/features/events/types/index.ts` and `src/types/auth.ts`.
They were derived from what the frontend sends, so **compare them with your Spring DTOs**.

**CORS / HTTPS (required in production):** the browser calls the API directly, so the Spring Boot app must allow the website's origin
(`Access-Control-Allow-Origin`, and handle the `OPTIONS` preflight for `Content-Type: application/json`), and must be served over
HTTPS when the website is (browsers block mixed content). Localhost URLs will not work from a deployed site.

Login stores `{ token, name, email }` under the `wp_auth` key in `localStorage` (or `sessionStorage` when "Remember me" is off),
exactly as the original app did. The token is not yet attached to any request because no endpoint in this frontend needs it.

## Analytics (GA4)

Events go to `window.dataLayer` and `gtag` (see `src/lib/analytics.ts`). To enable GA4, add two `next/script` tags to
`src/app/layout.tsx` (load `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`, then call `gtag('config', ...)`).
Events: `franchise_cta_click`, `application_started`, `application_step_completed`, `application_submitted`, `event_booking_submitted`, `store_selected`.

## Deploying to Vercel

1. Import the repository in Vercel (framework preset: **Next.js**, no extra configuration needed).
2. Set environment variables for Production (and Preview if wanted): `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SITE_URL`.
3. Deploy. Image optimisation (AVIF/WebP) is built in.
4. In the Spring Boot app, allow the Vercel domain in CORS.
5. Check `https://<your-domain>/sitemap.xml` and `/robots.txt`.

Keep Spring Boot deployed separately; this project does not proxy or duplicate any backend API.

## Waiting on management (placeholders already in place)

- `STATS` in `content.ts`: items with `approved: false` show "XXX / pending approval". Set `approved: true` once the numbers are approved.
- Store sizes show `X m²`, investment shows "Contact us" (`FORMATS` in `content.ts`).
- Phone numbers, store hours, news and legal pages are SAMPLE content.

See `MIGRATION_REPORT.md` for what changed during the React/Vite → Next.js/TypeScript migration.
