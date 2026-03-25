import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	try {
		const formData = await req.formData();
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

		// Forward the form data to the backend
		const response = await fetch(`${backendUrl}/auth/documents/upload-multiple`, {
			method: "POST",
			headers: {
				Cookie: cookies,
				"x-csrf-token": csrfToken,
			},
			body: formData,
			signal: AbortSignal.timeout(5 * 60 * 1000),
		});

		const responseText = await response.text();
		let data: Record<string, unknown> = {};
		try {
			data = responseText ? (JSON.parse(responseText) as Record<string, unknown>) : {};
		} catch {
			data = {};
		}

		if (!response.ok) {
			return NextResponse.json(
				{
					success: false,
					error:
						(typeof data.error === "string" && data.error) ||
						(typeof data.message === "string" && data.message) ||
						responseText ||
						"Failed to upload documents",
				},
				{ status: response.status },
			);
		}

		return NextResponse.json(data, { status: 200 });
	} catch (error) {
		console.error("[Upload Documents] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to upload documents",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
