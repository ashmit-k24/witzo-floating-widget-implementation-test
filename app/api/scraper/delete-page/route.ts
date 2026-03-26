import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
	try {
		const body = await req.json();
		const { url } = body;

		if (!url) {
			return NextResponse.json({ error: "URL is required" }, { status: 400 });
		}

		const cookies = req.headers.get("cookie") || "";
		const csrfToken =
			req.headers.get("x-csrf-token") ||
			cookies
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

		const response = await axios({
			method: "DELETE",
			url: `${backendUrl.replace(/\/+$/, "")}/auth/scraper/delete-page`,
			headers: {
				"Content-Type": "application/json",
				cookie: cookies,
				"x-csrf-token": csrfToken,
				"user-agent": req.headers.get("user-agent") || undefined,
			},
			data: { url },
			validateStatus: () => true,
			timeout: 5 * 60 * 1000,
		});

		if (response.status < 200 || response.status >= 300) {
			return NextResponse.json(response.data, { status: response.status });
		}

		return NextResponse.json(response.data, { status: 200 });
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
