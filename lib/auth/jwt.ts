export interface SessionClaims {
  personId: number;
  email: string;
  role: "ADMIN" | "MEMBER";
  exp: number;
}

// Decodes the JWT payload without verifying its signature - fine for
// routing decisions (middleware, "show the admin nav link or don't"), but
// never a substitute for real authorization. The backend re-verifies the
// signature on every actual request; this is only ever a UI hint.
export function decodeSessionToken(token: string): SessionClaims | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;

    const decoded = JSON.parse(base64UrlDecode(payload));
    if (typeof decoded.sub !== "string" || typeof decoded.role !== "string") {
      return null;
    }

    return {
      personId: Number(decoded.sub),
      email: decoded.email,
      role: decoded.role,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}

export function isExpired(claims: SessionClaims): boolean {
  return Date.now() >= claims.exp * 1000;
}

function base64UrlDecode(input: string): string {
  let base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  return atob(base64);
}
