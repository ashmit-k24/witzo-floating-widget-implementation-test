import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const cookies = req.headers.get("cookie") || "";
		const csrfToken = cookies
			.split(";")
			.find((c) => c.trim().startsWith("csrf_token="))
			?.split("=")[1];

		if (!csrfToken) {
			return NextResponse.json({ error: "CSRF token not found" }, { status: 401 });
		}

		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		console.log("[Sources API] Fetching from:", `${backendUrl}/auth/scraper/sources`);

		const response = await fetch(`${backendUrl}/auth/scraper/sources`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
		});

		const data = await response.json();

		console.log("[Sources API] Backend response status:", response.status);
		console.log("[Sources API] Backend response data:", data);

		if (!response.ok) {
			return NextResponse.json(data, { status: response.status });
		}

		return NextResponse.json(data, { status: 200 });
	} catch (error) {
		console.error("[Scraper Sources] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to fetch sources",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
