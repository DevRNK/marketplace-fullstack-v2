import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
    const token = request.cookies.get("token")?.value;
    const role = request.cookies.get("role")?.value;
    const pathname = request.nextUrl.pathname;

    const isAdminRoute = pathname.startsWith("/admin");
    const isAuthRoute =
        pathname.startsWith("/login") || pathname.startsWith("/register");

    if (isAdminRoute) {
        if (!token) {
            return NextResponse.redirect(new URL("/login", request.url));
        }

        if (role !== "ADMIN") {
            return NextResponse.redirect(new URL("/", request.url));
        }
    }

    if (isAuthRoute && token) {
        if (role === "ADMIN") {
            return NextResponse.redirect(new URL("/admin", request.url));
        }

        return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/login", "/register"],
};