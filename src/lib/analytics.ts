import { IS_DEV } from '@/lib/config';

// GA4 / GTM hooks. Works with gtag.js (see src/app/layout.tsx) and/or Google Tag Manager's dataLayer.
// Events used across the site:
//   franchise_cta_click {location}, application_started,
//   application_step_completed {step, step_name}, application_submitted,
//   event_booking_submitted, store_selected {store}
export function track(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
  if (IS_DEV) console.log('[track]', event, params);
}
