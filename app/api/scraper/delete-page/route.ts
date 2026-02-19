import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
	try {
		const body = await req.json();
		const { url } = body;

		if (!url) {
			return NextResponse.json({ error: "URL is required" }, { status: 400 });
		}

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

		const response = await fetch(`${backendUrl}/auth/scraper/delete-page`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: JSON.stringify({ url }),
		});

		const data = await response.json();

		if (!response.ok) {
			return NextResponse.json(data, { status: response.status });
		}

		return NextResponse.json(data, { status: 200 });
	} catch (error) {
		console.error("[Delete Page] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to delete page",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
