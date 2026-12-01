// Centralised HTTP layer for the Spring Boot backend.
// With NEXT_PUBLIC_API_URL empty, submissions are saved to localStorage (mock mode, as in the original app).
// Set NEXT_PUBLIC_API_URL to your backend and these POST to:
//   POST {API}/franchise-leads   -> { id }
//   POST {API}/event-bookings    -> { id }
//   POST {API}/auth/login        -> { token, name }
import { API_BASE_URL } from '@/lib/config';
import type { SubmissionResponse } from '@/types/api';

export const IS_MOCK_API: boolean = !API_BASE_URL;

export const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** POST JSON to the backend. Throws ApiError on a non-2xx status. */
export async function postJson<TBody, TResponse>(path: string, body: TBody): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError('Request failed', res.status);
  return (await res.json()) as TResponse;
}

/**
 * Submit a form payload. Real backend when configured, otherwise the localStorage mock
 * (key `wp_mock_<prefix>`, ids like `WP-LZ1X2Y`).
 */
export async function submitForm<TPayload extends object>(
  path: string,
  payload: TPayload,
  prefix: 'WP' | 'EV',
): Promise<SubmissionResponse> {
  if (API_BASE_URL) return postJson<TPayload, SubmissionResponse>(path, payload);
  await delay(900);
  const id = `${prefix}-${Date.now().toString(36).toUpperCase()}`;
  const key = `wp_mock_${prefix}`;
  const list: unknown[] = JSON.parse(localStorage.getItem(key) || '[]');
  list.push({ id, ...payload, status: 'New', createdAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(list));
  return { id };
}
