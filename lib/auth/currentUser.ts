import { getSessionToken } from "@/lib/api/session";
import { decodeSessionToken, type SessionClaims } from "./jwt";

// For Server Components/Actions that need to know who's signed in. Never
// trusted for authorization by itself - it's the same unverified decode
// middleware uses, just available deeper in the app than middleware runs.
export async function getCurrentUser(): Promise<SessionClaims | null> {
  const token = await getSessionToken();
  if (!token) {
    return null;
  }
  return decodeSessionToken(token);
}
