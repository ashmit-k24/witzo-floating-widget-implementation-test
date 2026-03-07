import { NextResponse } from "next/server";

function getBackendDefaultIconUrl(): string | null {
	const backendApiEndpoint = process.env.BACKEND_V1_API_ENDPOINT?.trim();
	if (!backendApiEndpoint) return null;

	const backendOrigin = backendApiEndpoint.replace(/\/api(?:\/v\d+)?\/?$/i, "");
	return `${backendOrigin.replace(/\/+$/, "")}/assets/images/witzo.png`;
}

function getFallbackIconResponse(request: Request) {
	return NextResponse.redirect(new URL("/assets/logo/witzo-logo.svg", request.url));
}

export async function GET(request: Request) {
	try {
		const iconUrl = getBackendDefaultIconUrl();
		if (!iconUrl) {
			return getFallbackIconResponse(request);
		}

		const response = await fetch(iconUrl, {
			method: "GET",
			cache: "no-store",
		});

		if (!response.ok) {
			return getFallbackIconResponse(request);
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
		return getFallbackIconResponse(request);
	}
}
