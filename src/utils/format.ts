// Formats an ISO date (YYYY-MM-DD) as e.g. "1 Oct 2026".
// timeZone UTC keeps server and browser output identical (no hydration mismatch / off-by-one day).
export const fmtDate = (d: string): string =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
