import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

/**
 * First gate for the CMS: signed-out visitors are sent to the login page. Every admin page,
 * server action and route handler checks the session again itself (see lib/auth/admin.ts).
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const admin = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
  const onLogin = pathname === "/admin/login";

  if (onLogin) {
    return admin ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
  }
  if (admin) return NextResponse.next();

  if (pathname.startsWith("/admin/upload")) {
    return NextResponse.json(
      { error: "Your session has ended. Please sign in again." },
      { status: 401 },
    );
  }
  const login = new URL("/admin/login", request.url);
  if (pathname !== "/admin") login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
