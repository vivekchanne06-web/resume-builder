import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/jwt";

function redirectToLogin(
  request: NextRequest,
  clearTokenCookie = false
): NextResponse {
  const loginUrl = new URL("/auth/login", request.url);
  const redirectTarget = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  if (redirectTarget) {
    loginUrl.searchParams.set("redirect", redirectTarget);
  }

  const response = NextResponse.redirect(loginUrl);
  if (clearTokenCookie) {
    response.cookies.delete("token");
  }
  return response;
}

/**
 * Protects authenticated app routes (`/dashboard` and `/resume/*`) by verifying
 * the HTTP-only `token` JWT cookie before rendering.
 */
export function proxy(request: NextRequest): NextResponse {
  const token = request.cookies.get("token")?.value;
  if (!token) {
    return redirectToLogin(request);
  }

  try {
    const decoded = verifyToken(token) as { user_Id?: unknown };
    if (typeof decoded?.user_Id !== "string" || decoded.user_Id.length === 0) {
      return redirectToLogin(request, true);
    }

    return NextResponse.next();
  } catch {
    return redirectToLogin(request, true);
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/resume/:path*"],
};
