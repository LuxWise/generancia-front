import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const VALID_PATHS = ["/facturacion", "/cotizacion", "/documentos", "/seguimiento"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/facturacion", request.url));
  }

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    VALID_PATHS.some((p) => pathname.startsWith(p))
  ) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
