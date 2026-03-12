import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();
		const cookies = req.headers.get("cookie") || "";
		const csrfToken = cookies
			.split(";")
			.find((cookie) => cookie.trim().startsWith("csrf_token="))
			?.split("=")[1];
		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;

		if (!csrfToken) {
			return NextResponse.json({ success: false, message: "CSRF token not found" }, { status: 401 });
		}

		if (!backendUrl) {
			return NextResponse.json({ success: false, message: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(`${backendUrl}/auth/system-message/use-default`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: JSON.stringify(body),
		});

		const data = await response.json();
		return NextResponse.json(data, { status: response.status });
	} catch (error) {
		console.error("[System Message Default] Error:", error);
		return NextResponse.json(
			{
				success: false,
				message: "Failed to switch to default system message",
				error: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
