import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const PUBLIC_API_PREFIXES = ["/api/auth/"];
const PUBLIC_PAGE_PREFIXES = ["/_next/", "/favicon.ico", "/file.svg", "/globe.svg", "/next.svg", "/vercel.svg", "/window.svg"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public API routes (auth)
  if (PUBLIC_API_PREFIXES.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Allow static assets
  if (PUBLIC_PAGE_PREFIXES.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // Protect API routes — return 401 JSON
  if (pathname.startsWith("/api/")) {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });
      if (!session) {
        return NextResponse.json(
          { status: "error", message: "Unauthorized", timestamp: new Date().toISOString() },
          { status: 401 }
        );
      }
    } catch {
      return NextResponse.json(
        { status: "error", message: "Unauthorized", timestamp: new Date().toISOString() },
        { status: 401 }
      );
    }
  }

  // Protect dashboard pages — redirect to login
  if (!pathname.startsWith("/api/") && !pathname.startsWith("/login") && !pathname.startsWith("/register")) {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });
      if (!session && pathname !== "/") {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
      }
    } catch {
      // Allow unauthenticated access to pages — auth is enforced client-side
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
