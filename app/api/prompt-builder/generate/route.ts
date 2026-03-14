import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	try {
		const body = await req.json();

		const backendUrl = process.env.BACKEND_V1_API_ENDPOINT;
		if (!backendUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const cookies = req.headers.get("cookie") || "";
		const csrfToken = cookies
			.split(";")
			.find((c) => c.trim().startsWith("csrf_token="))
			?.split("=")[1];

		if (!csrfToken) {
			return NextResponse.json({ error: "CSRF token not found" }, { status: 401 });
		}

		const response = await fetch(`${backendUrl}/auth/prompt-builder/generate`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: JSON.stringify(body),
		});

		const data = await response.json();

		if (!response.ok) {
			return NextResponse.json({ error: data.message || "Failed to generate prompt" }, { status: response.status });
		}

		return NextResponse.json({ prompt: data.prompt });
	} catch (error) {
		console.error("[PromptBuilder] Proxy error:", error);
		return NextResponse.json(
			{ error: "Failed to generate prompt", details: error instanceof Error ? error.message : String(error) },
			{ status: 500 },
		);
	}
}
