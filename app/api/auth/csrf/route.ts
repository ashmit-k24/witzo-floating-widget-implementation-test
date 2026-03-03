import { NextRequest, NextResponse } from "next/server";

/**
 * GET /api/auth/csrf
 * Returns the CSRF token from the request cookies
 * This endpoint allows the frontend to retrieve the CSRF token
 */
export async function GET(req: NextRequest) {
	// Get CSRF token from cookies
	const csrfToken = req.cookies.get("csrf_token")?.value;

	if (!csrfToken) {
		return NextResponse.json({ error: "CSRF token not found. Please authenticate first." }, { status: 401 });
	}

	return NextResponse.json(
		{ csrfToken },
		{
			status: 200,
			headers: {
				"Content-Type": "application/json",
			},
		},
	);
}
