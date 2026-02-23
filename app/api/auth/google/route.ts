import { NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Google OAuth handler
 * This endpoint initiates the Google OAuth flow by redirecting to the backend
 * The backend will then redirect to Google's OAuth page
 */
export async function GET() {
	try {
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const clientState = crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");

		// Construct the full backend OAuth URL
		const googleAuthUrl = `${backendUrl}/auth/google?clientState=${encodeURIComponent(clientState)}`;

		console.log(`[OAuth] Redirecting to backend: ${googleAuthUrl}`);

		// Redirect directly to backend OAuth endpoint
		// The backend will handle the redirect to Google
		const response = NextResponse.redirect(googleAuthUrl, 302);
		response.cookies.set("google_oauth_client_state", clientState, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/api/auth/google",
			maxAge: 60 * 10,
		});
		return response;
	} catch (error) {
		console.error("[OAuth] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to initiate OAuth flow",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
