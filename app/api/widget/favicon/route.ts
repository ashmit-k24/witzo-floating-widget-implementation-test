import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const cookies = req.headers.get("cookie") || "";
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const requestUrl = new URL(req.url);
		const targetUrl = requestUrl.searchParams.get("url") || "";
		if (!targetUrl.trim()) {
			return NextResponse.json({ error: "Website URL is required" }, { status: 400 });
		}

		const response = await fetch(`${backendUrl}/auth/widget/favicon?url=${encodeURIComponent(targetUrl)}`, {
			method: "GET",
			cache: "no-store",
			next: { revalidate: 0 },
			signal: AbortSignal.timeout(15000),
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
			},
		});

		const data = await response.json();
		if (!response.ok) {
			return NextResponse.json(data, { status: response.status });
		}

		return NextResponse.json(data, {
			status: 200,
			headers: {
				"Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
				Pragma: "no-cache",
				Expires: "0",
			},
		});
	} catch (error) {
		console.error("[Widget Favicon] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to resolve widget favicon",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
