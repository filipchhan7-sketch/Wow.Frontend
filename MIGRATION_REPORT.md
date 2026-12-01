# Migration report: React + Vite (JavaScript) → Next.js + TypeScript

## Where the original lives

| Reference | Meaning |
|---|---|
| tag `vite-original` (commit `c80c0c9`) | The original React + Vite + React Router app, untouched |
| branch/tag `nextjs-js-baseline` | First migration step: Next.js App Router, still JavaScript |
| branch `nextjs-typescript` | This migration (TypeScript, feature folders, SEO, images) |

Nothing from the original was deleted from history. The TypeScript work is **uncommitted** on `nextjs-typescript` so it can be reviewed first.

## What was migrated

- **Routing:** all 16 URLs kept (`/` → `/menu` redirect, `/news/[slug]` with real 404s). React Router → `next/link`, `usePathname`, `useRouter`. A small `NavLink` keeps the active-link styling.
- **TypeScript:** every `.js/.jsx` file is now `.ts/.tsx` under `strict`. Props, state, form data, API payloads/responses, auth data and all data files are typed (`src/types`, `src/features/*/types`).
- **Architecture:** feature-based folders (`features/home|menu|stores|franchise|events|news|contact|legal|auth|admin`), shared `components/{layout,ui,common}`, `services/`, `constants/`, `lib/`, `styles/`.
- **API layer:** `services/api.ts` (one HTTP client + the original localStorage mock mode), `franchise.service.ts`, `events.service.ts`, `auth.service.ts`. Endpoints, methods, headers, error messages and storage keys are unchanged.
- **Server/Client split:** pages without state (Home, Story, Franchise, International, Contact, Legal, News detail, Events shell, most sections) are Server Components. Motion on those uses `framer-motion/client`. The Events page was split into a server page plus a client `EventBookingForm`.
- **Styling:** Tailwind remains primary. Brand tokens moved to `styles/variables.css`. CSS Modules now hold the marquee animation and the hero artwork fade mask. No colours, fonts or layouts were changed.
- **Images:** every content `<img>` became `next/image` (AVIF/WebP, responsive `sizes`, hero/LCP images `priority`). The Franchise hero background (a 2.2 MB CSS background) became an optimised `<Image fill>`.
- **SEO:** per-page title/description/canonical/Open Graph/Twitter via `lib/seo.ts`, `sitemap.ts`, `robots.ts`, JSON-LD (`Organization` site-wide, `NewsArticle` on articles), `noindex` on `/login` and `/admin`, heading hierarchy fixes.

## What was preserved

UI, copy, animations, page transitions, routes, form fields and validation, draft saving, analytics events, demo mode, API contracts, the `wp_auth`/`wp_mock_*`/draft storage keys, all placeholder content, and all existing-but-unused components (`FeatureCard`, `FryBox`, `MenuTile`, `ProductCard`, `Stats`, `Steps`, teasers) — migrated, not deleted.

## Dependencies

| Change | Packages |
|---|---|
| Removed | `vite`, `@vitejs/plugin-react`, `react-router-dom` |
| Upgraded | `react`, `react-dom` 18 → 19 |
| Added | `next`, `typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `eslint`, `eslint-config-next` |
| Kept | `framer-motion`, `tailwindcss`, `postcss`, `autoprefixer` |

## Improvements beyond a straight port

- Server-rendered HTML now contains the real page content in order. (In the earlier build, several pages emitted a "Loading…" fallback with the content in a hidden streamed block.) A root `loading.tsx` was therefore **not** added: for static pages it would hide content from crawlers.
- The login form is now server-rendered (`?from=` is read at submit time instead of via `useSearchParams`), and the redirect target only accepts same-site paths (`//x` and `/\x` rejected).
- Form drafts are restored after mount (no hydration mismatch); dates are formatted in UTC.
- Images: multi-megabyte PNGs are served as AVIF at ~30–100 KB per variant.
- Fonts are self-hosted by `next/font` (no render-blocking Google Fonts request).
- Heading levels no longer skip (footer, stores, news).

## Issues found and fixed during the migration

1. Tailwind `content` only scanned `.js/.jsx` — would have purged every class in `.tsx` files. Fixed.
2. `tsconfig.json` was reset to non-strict defaults once during the work; restored and re-verified (strict stays on).
3. React 19 lint rules flagged `setState` in effects and a ref read during render (Navbar, CountryPacker, FrozenRoute); rewritten with identical behaviour. One documented exception remains in `EventBookingForm` (restoring a `localStorage` draft after mount).
4. A global loading boundary caused hidden content in the static HTML — removed (see above).
5. `Apply` referenced a state field (`fullName`) that never existed; replaced with the equivalent `firstName`.

## Verification actually performed

- `npx tsc --noEmit`: 0 errors (strict). `npm run lint`: 0 errors, 0 warnings. `npm run build`: succeeds (26 static pages incl. `sitemap.xml`, `robots.txt`).
- Server-rendered HTML of all 16 routes compared against the pre-TypeScript build (before the final heading-level fixes): text, links and headings identical on every route; CSS classes identical except the intentional changes (marquee/hero → CSS Modules, Franchise hero background → `<Image>`, login now server-rendered).
- All 183 optimised image URLs return `200 image/avif`.
- Real-API path against a mock Spring-style backend, comparing the previous build and this one: franchise lead and event booking request bodies are byte-identical; login requests, the 401 message, the stored session and the `?from=` redirect are identical. Server-error (500) state, validation messages, "Sending…" state, draft save/clear, and mock mode all behave correctly.
- In the browser: Menu, Story and Franchise compared side by side against the previous build (no differences seen), Home inspected on its own (hero artwork, crown, marquee render correctly); mobile menu opens, highlights the active page and closes on navigation; news filter, store search and the admin dashboard (tabs, filter, suspend, toggles) work; 404s and the `/` redirect work.

## Not done / not verified

- **Not tested against your real Spring Boot server.** DTOs were inferred from what the frontend sends. Please compare them with the Spring DTOs and confirm CORS.
- **Core Web Vitals were not measured** (no Lighthouse run). Image weight and font loading were improved, but LCP/INP/CLS numbers are unknown.
- Side-by-side visual comparison covered 3 pages on desktop, plus the Home page and mobile menu inspected alone; not every page at every breakpoint. File-upload, refresh-token and CRUD flows do not exist in this frontend, so there was nothing to migrate.
- `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000`; set the real domain before deploying or sitemap/canonical URLs will be wrong.
- `FrozenRoute` (keeps the exit fade between pages) relies on a Next.js internal import. If a future Next.js version removes it, make it return `children`: only the exit fade is lost.
- The footer year is computed at build time, so it updates on the next deploy after New Year.
- `/admin` is still an unguarded UI preview with sample data (unchanged from the original).
- Placeholder content (phone, store hours, news, legal text, `STATS` values) is unchanged and still needs real data.
- Structured data for stores (`LocalBusiness`) was intentionally not added because the store data is still placeholder.
