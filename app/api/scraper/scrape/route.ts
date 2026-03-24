import { NextRequest, NextResponse } from "next/server";

const SCRAPER_DEFAULT_MAX_DEPTH = 3;
const SCRAPER_MAX_DEPTH = 10;

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const { url, maxDepth } = body;

		// Validate URL
		if (!url) {
			return NextResponse.json({ error: "URL is required" }, { status: 400 });
		}

		// Get cookies from the request to forward to backend
		const cookies = req.headers.get("cookie") || "";

		// Get CSRF token from cookies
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

		const normalizedMaxDepth = Math.max(0, Math.min(SCRAPER_MAX_DEPTH, Number(maxDepth) || SCRAPER_DEFAULT_MAX_DEPTH));

		// Forward to backend — backend uses its own default for maxPages
		const response = await fetch(`${backendUrl}/auth/scraper/scrape`, {
			method: "POST",
			signal: AbortSignal.timeout(110000),
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: JSON.stringify({
				url,
				maxDepth: normalizedMaxDepth,
			}),
		});

		const data = await response.json();

		if (!response.ok) {
			return NextResponse.json(data, { status: response.status });
		}

		return NextResponse.json(data, { status: response.status });
	} catch (error) {
		console.error("[Scraper] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to scrape website",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
