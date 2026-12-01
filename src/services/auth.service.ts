// Login helper.
// - If NEXT_PUBLIC_API_URL is set: POST {API}/auth/login  { email, password }  ->  { token, name }
// - If not set: demo mode with the fake account below (for development only).
import { API_BASE_URL } from '@/lib/config';
import { delay } from '@/services/api';
import type { AuthSession, LoginCredentials, LoginResponse } from '@/types/auth';

const KEY = 'wp_auth';
const DEMO = { email: 'admin@wowpotato.com', password: 'admin123' } as const;
export const DEMO_MODE: boolean = !API_BASE_URL;
export const DEMO_HINT = `${DEMO.email} / ${DEMO.password}`;

export async function login({ email, password, remember }: LoginCredentials): Promise<LoginResponse> {
  let data: LoginResponse;
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.status === 401 || res.status === 403) throw new Error('Wrong email or password.');
    if (!res.ok) throw new Error('Something went wrong on the server. Please try again.');
    data = (await res.json()) as LoginResponse;
  } else {
    await delay(800);
    if (email.toLowerCase() !== DEMO.email || password !== DEMO.password) throw new Error('Wrong email or password.');
    data = { token: 'demo-token', name: 'Admin (demo)' };
  }
  const store = remember ? localStorage : sessionStorage;
  const session: AuthSession = { token: data.token, name: data.name, email };
  store.setItem(KEY, JSON.stringify(session));
  return data;
}

export function getAuth(): AuthSession | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) || sessionStorage.getItem(KEY) || 'null') as AuthSession | null;
  } catch {
    return null;
  }
}

export function logout(): void {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}
