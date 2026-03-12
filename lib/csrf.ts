import { frontendAxios } from "@/config/axios";

/**
 * CSRF Token Response Structure
 */
export interface CSRFTokenResponse {
	csrfToken: string;
}

export class CSRFTokenFetchError extends Error {
	status?: number;

	constructor(message: string, status?: number) {
		super(message);
		this.name = "CSRFTokenFetchError";
		this.status = status;
	}
}

/**
 * Retrieves the CSRF token from cookies
 * @returns The CSRF token string or null if not found
 */
export function getCSRFTokenFromCookie(): string | null {
	if (typeof document === "undefined") return null;

	const cookies = document.cookie.split(";");
	const csrfCookie = cookies.find((cookie) => cookie.trim().startsWith("csrf_token="));

	if (csrfCookie) {
		const eqIndex = csrfCookie.indexOf("=");
		return eqIndex !== -1 ? csrfCookie.slice(eqIndex + 1) : null;
	}

	return null;
}

/**
 * Fetches CSRF token from the backend
 * Uses backendAxios to make the request
 * @returns Promise that resolves to the CSRF token response
 */
export async function fetchCSRFToken(): Promise<CSRFTokenResponse> {
	const tokenFromCookie = getCSRFTokenFromCookie();
	if (tokenFromCookie) {
		return { csrfToken: tokenFromCookie };
	}

	const response = await frontendAxios.get<CSRFTokenResponse>("/auth/csrf-token");
	const fallbackMessage = response.status === 429 ? "Failed to fetch CSRF token" : "Failed to fetch CSRF token";

	if (response.status !== 200) {
		throw new CSRFTokenFetchError(
			response.status === 429
				? fallbackMessage
				: (response.data as { error?: string } | undefined)?.error || fallbackMessage,
			response.status,
		);
	}

	if (!response.data || !response.data.csrfToken) {
		throw new CSRFTokenFetchError("Invalid CSRF token response", response.status);
	}

	return response.data;
}
