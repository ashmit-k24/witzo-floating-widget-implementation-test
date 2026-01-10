import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const cookies = req.headers.get("cookie") || "";

		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(`${backendUrl}/auth/widget/key`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
			},
		});

		const data = await response.json();

		if (!response.ok) {
			return NextResponse.json(data, { status: response.status });
		}

		return NextResponse.json(data, { status: response.status });
	} catch (error) {
		console.error("[Widget Key] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to fetch widget key",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
