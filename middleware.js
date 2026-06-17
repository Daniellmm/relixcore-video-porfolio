import { NextResponse } from "next/server";

const FIVERR_TRUE_VALUES = new Set(["1", "true", "yes", "on"]);

function isFiverrSafeModeEnabled() {
  const value = (process.env.NEXT_PUBLIC_FIVERR_SAFE_MODE || "").toLowerCase();
  return FIVERR_TRUE_VALUES.has(value);
}

export function middleware(request) {
  if (!isFiverrSafeModeEnabled()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  const isPortfolioRoute =
    pathname === "/portfolio" || pathname.startsWith("/portfolio/");

  if (isPortfolioRoute) {
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = "/portfolio";
  redirectUrl.search = "";
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|.*\\..*).*)"],
};
