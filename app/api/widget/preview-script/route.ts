import { NextResponse } from "next/server";

function getBackendWidgetScriptUrl(): string | null {
	const backendApiEndpoint = process.env.BACKEND_V1_API_ENDPOINT?.trim();
	if (!backendApiEndpoint) return null;

	// BACKEND_V1_API_ENDPOINT is usually ".../api". Convert it to backend origin.
	const backendOrigin = backendApiEndpoint.replace(/\/api(?:\/v\d+)?\/?$/i, "");
	return `${backendOrigin.replace(/\/+$/, "")}/widget/witzo-chat.js`;
}

export async function GET() {
	try {
		const scriptUrl = getBackendWidgetScriptUrl();
		if (!scriptUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(scriptUrl, {
			method: "GET",
			cache: "no-store",
		});

		if (!response.ok) {
			return NextResponse.json(
				{
					error: "Failed to fetch widget preview script",
					details: `Upstream status: ${response.status}`,
				},
				{ status: response.status },
			);
		}

		const script = await response.text();
		return new NextResponse(script, {
			status: 200,
			headers: {
				"Content-Type": "application/javascript; charset=utf-8",
				"Cache-Control": "no-store, must-revalidate",
				Pragma: "no-cache",
				Expires: "0",
			},
		});
	} catch (error) {
		console.error("[Widget Preview Script] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to load widget preview script",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
