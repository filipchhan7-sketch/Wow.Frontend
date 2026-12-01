// Central place for client-exposed configuration.
// NEXT_PUBLIC_* values are inlined into the browser bundle at build time - never put secrets here.
// Empty API_BASE_URL = mock/demo mode (submissions saved to localStorage, demo login).
export const API_BASE_URL: string = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
export const IS_DEV: boolean = process.env.NODE_ENV === 'development';

/** Public site origin used for canonical URLs, Open Graph, sitemap and robots. */
export const SITE_URL: string = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
