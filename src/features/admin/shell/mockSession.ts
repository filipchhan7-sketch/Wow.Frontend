// PHASE 1 MOCK LOGIN ONLY. This flag lives in the browser and is NOT authentication or security.
// Real authentication (Spring Boot) replaces this in Phase 2.
const KEY = 'wp_admin_mock_session';

export function hasMockSession(): boolean {
  try { return !!(sessionStorage.getItem(KEY) || localStorage.getItem(KEY)); } catch { return false; }
}
export function startMockSession(remember: boolean): void {
  try { (remember ? localStorage : sessionStorage).setItem(KEY, '1'); } catch { /* storage unavailable */ }
}
export function endMockSession(): void {
  try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
}
