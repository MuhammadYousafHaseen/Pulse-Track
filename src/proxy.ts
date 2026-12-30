import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// -----------------------------
// Public routes
// -----------------------------
const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/guides",
  "/methodology",
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
  "/disclaimer",
  "/auth/login",
  "/auth/register",
];

// -----------------------------
// Admin route prefix
// -----------------------------
const ADMIN_ROUTE = "/admin-dashboard";

// -----------------------------
// Protected route prefixes
// -----------------------------
const PROTECTED_ROUTES = [
  "/dashboard",
  "/workouts",
  "/nutrition",
  "/weight",
  "/goals",
  "/admin-dashboard",
];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isPublicRoute =
    PUBLIC_ROUTES.includes(pathname) || pathname.startsWith("/guides/");

  if (isPublicRoute) {
    if (
      token &&
      (pathname === "/auth/login" || pathname === "/auth/register")
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  }

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  if (pathname.startsWith(ADMIN_ROUTE)) {
    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    if (token.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/workouts/:path*",
    "/nutrition/:path*",
    "/weight/:path*",
    "/goals/:path*",
    "/admin-dashboard/:path*",
    "/auth/login",
    "/auth/register",
  ],
};