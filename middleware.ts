import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/dashboard", "/voices", "/generate", "/history", "/settings"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  if (!isProtected) return NextResponse.next();

  const hasSession = Boolean(req.cookies.get("sb-access-token")?.value || req.cookies.get("sb:token")?.value);
  if (!hasSession) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/voices/:path*", "/generate/:path*", "/history/:path*", "/settings/:path*"]
};
