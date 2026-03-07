import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	try {
		const formData = await req.formData();
		const cookies = req.headers.get("cookie") || "";
		const csrfToken = cookies
			.split(";")
			.find((cookie) => cookie.trim().startsWith("csrf_token="))
			?.split("=")[1];

		if (!csrfToken) {
			return NextResponse.json({ error: "CSRF token not found" }, { status: 401 });
		}

		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(`${backendUrl}/auth/widget/icon/upload`, {
			method: "POST",
			headers: {
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: formData,
		});

		const responseText = await response.text();
		const responseContentType = response.headers.get("content-type") || "";
		const isJsonResponse = responseContentType.toLowerCase().includes("application/json");
		const data = isJsonResponse && responseText ? JSON.parse(responseText) : null;
		if (!response.ok) {
			if (data) {
				return NextResponse.json(data, { status: response.status });
			}
			return NextResponse.json({ error: responseText || "Widget icon upload failed" }, { status: response.status });
		}

		if (data) {
			return NextResponse.json(data, { status: 200 });
		}
		return NextResponse.json({ error: "Unexpected response from widget icon upload" }, { status: 502 });
	} catch (error) {
		console.error("[Widget Icon Upload] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to upload widget icon",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
