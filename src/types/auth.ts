export interface LoginCredentials {
  email: string;
  password: string;
  /** true => persist in localStorage, false => sessionStorage */
  remember: boolean;
}

/** POST /auth/login response. */
export interface LoginResponse {
  token: string;
  /** Display name; the backend may omit it. */
  name?: string;
}

/** What is stored under the `wp_auth` storage key. */
export interface AuthSession {
  token: string;
  name?: string;
  email: string;
}
