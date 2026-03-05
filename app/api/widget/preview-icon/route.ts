import { NextResponse } from "next/server";

function getBackendDefaultIconUrl(): string | null {
	const backendApiEndpoint = process.env.BACKEND_V1_API_ENDPOINT?.trim();
	if (!backendApiEndpoint) return null;

	const backendOrigin = backendApiEndpoint.replace(/\/api(?:\/v\d+)?\/?$/i, "");
	return `${backendOrigin.replace(/\/+$/, "")}/assets/images/witzo.png`;
}

export async function GET() {
	try {
		const iconUrl = getBackendDefaultIconUrl();
		if (!iconUrl) {
			return NextResponse.json({ error: "Backend URL not configured" }, { status: 500 });
		}

		const response = await fetch(iconUrl, {
			method: "GET",
			cache: "no-store",
		});

		if (!response.ok) {
			return NextResponse.json(
				{
					error: "Failed to fetch widget preview icon",
					details: `Upstream status: ${response.status}`,
				},
				{ status: response.status },
			);
		}

		const buffer = await response.arrayBuffer();
		const contentType = response.headers.get("content-type") || "image/png";

		return new NextResponse(buffer, {
			status: 200,
			headers: {
				"Content-Type": contentType,
				"Cache-Control": "no-store, must-revalidate",
				Pragma: "no-cache",
				Expires: "0",
			},
		});
	} catch (error) {
		console.error("[Widget Preview Icon] Error:", error);
		return NextResponse.json(
			{
				error: "Failed to load widget preview icon",
				details: error instanceof Error ? error.message : String(error),
			},
			{ status: 500 },
		);
	}
}
