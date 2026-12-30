import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

// -----------------------------
// Public routes
// -----------------------------
const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/contact",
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

  // Never interfere with NextAuth, API, Next internals, or static files
  if (
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Get JWT token from NextAuth
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  // 1. Public routes
  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  if (isPublicRoute) {
    if (
      token &&
      (pathname === "/auth/login" || pathname === "/auth/register")
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  }

  // 2. Protected routes
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // 3. Admin protection
  if (pathname.startsWith(ADMIN_ROUTE)) {
    if (!token) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    if (token.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  // 4. Allow request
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