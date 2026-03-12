import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	try {
		const cookies = req.headers.get("cookie") || "";
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;

		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(`${backendUrl}/auth/system-message`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
			},
			cache: "no-store",
		});

		const data = await response.json();
		return NextResponse.json(data, { status: response.status });
	} catch (error) {
		console.error("[System Message] Error:", error);
		return NextResponse.json(
			{
				success: false,
				message: "Failed to load system message settings",
				error: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
