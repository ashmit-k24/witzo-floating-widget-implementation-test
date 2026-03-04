import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

const HOP_BY_HOP_HEADERS = new Set([
	"connection",
	"keep-alive",
	"proxy-authenticate",
	"proxy-authorization",
	"te",
	"trailer",
	"transfer-encoding",
	"upgrade",
	"content-length",
]);

const ALLOWED_BACKEND_PREFIXES = new Set([
	"auth",
	"usage",
	"overview",
	"scraper",
	"chat",
	"documents",
	"widget",
	"lead-webhook",
	"feedback",
	"leads",
]);

/**
 * Removes the base URL of the front end API from the passed URL,
 * including its query string, and prepends the BACKEND_V1_API_ENDPOINT.
 * @param url The complete URL (pathname + search params) of the Next.js API request
 * @returns The backend endpoint URL
 */
function removeFrontEndAPIBaseURL(url: string): string {
	const FRONT_END_API_URL = "/api";

	if (!url.startsWith(FRONT_END_API_URL)) {
		throw new Error("Invalid endpoint");
	}

	const regex = new RegExp(`^${FRONT_END_API_URL}`);
	return process.env.BACKEND_V1_API_ENDPOINT + url.replace(regex, "");
}

function isAllowedBackendPath(pathname: string): boolean {
	const backendPath = pathname.replace(/^\/api\/?/, "");
	const [prefix] = backendPath.split("/");
	return ALLOWED_BACKEND_PREFIXES.has(prefix || "");
}

async function proxyRequest(req: NextRequest) {
	try {
		const { pathname, search } = req.nextUrl;
		const method = req.method;
		const headers = Object.fromEntries(req.headers);

		if (!pathname) throw new Error("Invalid URL");
		if (!isAllowedBackendPath(pathname)) {
			return NextResponse.json({ error: "Endpoint not allowed" }, { status: 404 });
		}

		const fullUrl = pathname + search;
		const backendEndpoint = removeFrontEndAPIBaseURL(fullUrl);

		if (process.env.NODE_ENV !== "production") {
			console.log(`[Proxy] ${method} ${fullUrl} -> ${backendEndpoint}`);
		}

		const forwardHeaders: Record<string, string | undefined> = {
			accept: headers["accept"],
			"content-type": headers["content-type"],
			"x-csrf-token": headers["x-csrf-token"],
			cookie: headers["cookie"],
			"user-agent": headers["user-agent"],
		};

		const hasRequestBody = !["GET", "HEAD"].includes(method);
		let body: unknown = undefined;
		if (hasRequestBody) {
			const contentType = headers["content-type"]?.toLowerCase() || "";
			const rawBody = await req.arrayBuffer();
			if (rawBody.byteLength > 0) {
				if (contentType.includes("application/json")) {
					const rawText = Buffer.from(rawBody).toString("utf-8");
					try {
						body = JSON.parse(rawText);
					} catch {
						return NextResponse.json(
							{
								error: "Invalid JSON body",
							},
							{ status: 400 },
						);
					}
				} else {
					body = Buffer.from(rawBody);
				}
			} else {
				body = undefined;
			}
		}

		const response = await axios({
			method,
			url: backendEndpoint,
			headers: forwardHeaders,
			data: body,
			responseType: "arraybuffer",
			validateStatus: () => true,
		});

		if (process.env.NODE_ENV !== "production") {
			console.log(`[Proxy] Backend response status: ${response.status}`);
		}

		const responseHeaders = new Headers();
		for (const [headerName, headerValue] of Object.entries(response.headers)) {
			const normalizedName = headerName.toLowerCase();
			if (normalizedName === "set-cookie" || HOP_BY_HOP_HEADERS.has(normalizedName)) {
				continue;
			}

			if (Array.isArray(headerValue)) {
				for (const value of headerValue) {
					responseHeaders.append(headerName, value);
				}
				continue;
			}

			if (headerValue !== undefined) {
				responseHeaders.set(headerName, String(headerValue));
			}
		}

		const nextResponse = new NextResponse(response.data ? Buffer.from(response.data) : null, {
			status: response.status,
			headers: responseHeaders,
		});

		const setCookie = response.headers["set-cookie"];
		if (setCookie) {
			if (Array.isArray(setCookie)) {
				setCookie.forEach((cookie) => {
					nextResponse.headers.append("set-cookie", cookie);
				});
			} else {
				nextResponse.headers.set("set-cookie", setCookie as string);
			}
		}

		return nextResponse;
	} catch (error) {
		console.error("[Proxy] API Error:", error);
		const isDev = process.env.NODE_ENV !== "production";
		return NextResponse.json(
			{
				error: "Request failed",
				...(isDev && { details: error instanceof Error ? error.message : String(error) }),
			},
			{ status: 500 },
		);
	}
}

export async function GET(req: NextRequest) {
	return proxyRequest(req);
}

export async function POST(req: NextRequest) {
	return proxyRequest(req);
}

export async function PUT(req: NextRequest) {
	return proxyRequest(req);
}

export async function DELETE(req: NextRequest) {
	return proxyRequest(req);
}

export async function PATCH(req: NextRequest) {
	return proxyRequest(req);
}
