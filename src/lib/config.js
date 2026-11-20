// Central place for client-exposed configuration.
// NEXT_PUBLIC_* values are inlined into the browser bundle at build time — never put secrets here.
// Empty API_BASE_URL = mock/demo mode (submissions saved to localStorage, demo login).
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/+$/, '');
export const IS_DEV = process.env.NODE_ENV === 'development';
