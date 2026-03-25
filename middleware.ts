import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	const isAuthenticated =
		Boolean(request.cookies.get("access_token")?.value) || Boolean(request.cookies.get("refresh_token")?.value);

	// Authenticated users may only visit /dashboard and /dashboard/*
	// Allow /login and /signup so expired-cookie users can still sign in.
	// Also allow checkout-related pages outside /dashboard.
	const allowedAuthenticatedPages = ["/login", "/signup", "/pay", "/payment-status"];
	if (
		isAuthenticated &&
		!pathname.startsWith("/dashboard") &&
		!allowedAuthenticatedPages.some((p) => pathname.startsWith(p))
	) {
		return NextResponse.redirect(new URL("/dashboard", request.url));
	}

	return NextResponse.next();
}

export const config = {
	matcher: [
		/*
		 * Match all request paths EXCEPT:
		 * - _next/static  (static files)
		 * - _next/image   (image optimisation)
		 * - favicon.ico / favicon.png
		 * - /api/*        (Next.js BFF routes)
		 * - /assets/*     (public static assets)
		 * - /widget/*     (public widget assets)
		 * - /dummyimage/* (public image files)
		 * - files with extensions (images, fonts, etc.)
		 */
		"/((?!_next/static|_next/image|favicon\\.ico|favicon\\.png|api/|assets/|widget/|dummyimage/|.*\\..*).*)",
	],
};
