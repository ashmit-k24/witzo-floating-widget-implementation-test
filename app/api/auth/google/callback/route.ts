import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

/**
 * Google OAuth callback handler
 * This endpoint receives the callback from Google after user authentication
 * and forwards it to the backend to complete the OAuth flow
 */
export async function GET(req: NextRequest) {
	try {
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		// Get the full URL with query parameters (code, state, etc.)
		const { searchParams } = req.nextUrl;
		const queryString = searchParams.toString();

		// Get cookies from the request to forward to backend
		const cookies = req.headers.get("cookie") || "";

		// Construct the backend callback URL with all query parameters
		const callbackUrl = `${backendUrl}/auth/google/callback?${queryString}`;

		// Forward the callback to backend
		const response = await axios.get(callbackUrl, {
			headers: {
				cookie: cookies,
			},
			maxRedirects: 0,
			validateStatus: (status) => status >= 200 && status < 400,
		});

		const locationHeader = response.headers.location as string | undefined;
		const fallbackTarget = new URL("/", req.url).toString();
		let redirectTarget = fallbackTarget;

		if (locationHeader) {
			const candidateUrl = new URL(locationHeader, req.url);
			// The backend may emit an absolute FRONTEND_URL that differs by host variant
			// (for example, `www` vs apex). Keep the backend-selected path/query, but
			// always land on the current site origin so the auth cookies apply locally.
			const normalizedTarget = new URL(req.nextUrl.origin);
			normalizedTarget.pathname = candidateUrl.pathname || "/";
			normalizedTarget.search = candidateUrl.search;
			normalizedTarget.hash = candidateUrl.hash;
			redirectTarget = normalizedTarget.toString();
		}

		// Preserve backend redirect target (success/failure) when provided.
		const nextResponse = NextResponse.redirect(redirectTarget);

		// Forward any Set-Cookie headers from backend
		const setCookie = response.headers["set-cookie"];
		if (setCookie) {
			if (Array.isArray(setCookie)) {
				setCookie.forEach((cookie) => {
					nextResponse.headers.append("set-cookie", cookie);
				});
			} else {
				nextResponse.headers.set("set-cookie", setCookie as string);
			}
		}

		return nextResponse;
	} catch (error: unknown) {
		console.error("[OAuth Callback] Error:", error);

		// If there's an error, redirect to home page with error
		const homeUrl = new URL("/", req.url);
		homeUrl.searchParams.set("error", "oauth_failed");

		return NextResponse.redirect(homeUrl);
	}
}
