import { NextResponse, type NextRequest } from "next/server";
import { decodeSessionToken, isExpired } from "@/lib/auth/jwt";

// Must match lib/api/session.ts's SESSION_COOKIE_NAME. Not imported
// directly - that module pulls in next/headers, whose cookies() API isn't
// meant to be called from middleware's Edge context (middleware reads
// cookies straight off the request/response instead).
const SESSION_COOKIE_NAME = "session";

const PUBLIC_PATHS = ["/login"];

// This is a routing gate only - it decides which page loads, nothing
// more. The backend re-checks real authorization on every actual API
// call, so a bug here is a UX annoyance, not a security hole.
// Named `proxy` (not `middleware`) - Next.js 16 renamed the convention;
// the export name has to match the file name's new meaning.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublicPath = PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const claims = token ? decodeSessionToken(token) : null;
  const isAuthenticated = claims !== null && !isExpired(claims);

  if (!isAuthenticated) {
    if (isPublicPath) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isPublicPath) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (pathname.startsWith("/admin") && claims.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Excludes Next's own internals and common static file extensions - so a
// signed-out visitor's own page assets (a background image under public/,
// for example) don't themselves get redirected to /login.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)"],
};
