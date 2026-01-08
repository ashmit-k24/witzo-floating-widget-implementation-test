import { NextRequest, NextResponse } from "next/server";

/**
 * Google OAuth handler
 * This endpoint initiates the Google OAuth flow by redirecting to the backend
 * The backend will then redirect to Google's OAuth page
 */
export async function GET(req: NextRequest) {
	try {
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		// Construct the full backend OAuth URL
		const googleAuthUrl = `${backendUrl}/auth/google`;

		console.log(`[OAuth] Redirecting to backend: ${googleAuthUrl}`);

		// Redirect directly to backend OAuth endpoint
		// The backend will handle the redirect to Google
		return NextResponse.redirect(googleAuthUrl, 302);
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
