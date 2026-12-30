const USER_KEY = "apple-david-user";

const DEMO_EMAIL = "groomer@appledavid.ph";
const DEMO_PASSWORD = "appledavid123";

export function login(email: string, password: string): boolean {
  const ok = email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
  if (ok) {
    try {
      localStorage.setItem(USER_KEY, email.trim());
    } catch {
      /* ignore storage errors */
    }
  }
  return ok;
}

export function isLoggedIn(): boolean {
  try {
    return localStorage.getItem(USER_KEY) !== null;
  } catch {
    return false;
  }
}

export function logout() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    /* ignore storage errors */
  }
}
