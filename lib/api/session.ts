import { cookies } from "next/headers";

// The only place that touches the session cookie - never write or clear it
// anywhere else. Keeping it in one place is what makes it possible to
// change the cookie's name/settings later without hunting through every
// Server Action that logs someone in or out.
const SESSION_COOKIE_NAME = "session";

export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    // Matches the backend's own token lifetime (jwt.expiration-minutes,
    // 480 by default) - the cookie shouldn't outlive the token it holds.
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE_NAME);
}

export async function getSessionToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(SESSION_COOKIE_NAME)?.value;
}

export { SESSION_COOKIE_NAME };
