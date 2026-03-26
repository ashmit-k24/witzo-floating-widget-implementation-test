import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ jobId: string }> }) {
	try {
		const cookies = req.headers.get("cookie") || "";
		const { jobId } = await context.params;

		if (!jobId?.trim()) {
			return NextResponse.json({ error: "jobId is required" }, { status: 400 });
		}

		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(`${backendUrl}/auth/scraper/progress/${encodeURIComponent(jobId)}`, {
			method: "GET",
			cache: "no-store",
			next: { revalidate: 0 },
			signal: AbortSignal.timeout(10000),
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
		console.error("[Scraper Progress By Job] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to fetch scrape progress",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
