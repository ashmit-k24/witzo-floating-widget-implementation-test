import { frontendAxios } from "@/config/axios";

/**
 * CSRF Token Response Structure
 */
export interface CSRFTokenResponse {
	csrfToken: string;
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
	const response = await frontendAxios.get<CSRFTokenResponse>("/auth/csrf-token");

	if (!response.data || !response.data.csrfToken) {
		throw new Error("Invalid CSRF token response");
	}

	return response.data;
}
