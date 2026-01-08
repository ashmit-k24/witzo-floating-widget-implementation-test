import { getCSRFTokenFromCookie } from "@/lib/csrf";
import { RefreshTokenResponse } from "@/types/auth";
import axios from "axios";

/**
 * Call the refresh token endpoint
 * NOTE: We use a raw axios instance here to avoid circular dependencies
 * with the interceptors in config/axios.ts
 */
export const refreshToken = async (): Promise<RefreshTokenResponse> => {
	try {
		const csrfToken = getCSRFTokenFromCookie();

		console.log("[RefreshToken] Starting token refresh...");
		console.log("[RefreshToken] CSRF Token:", csrfToken ? "Present" : "Missing");

		const response = await axios.post(
			"/api/auth/refresh",
			{},
			{
				withCredentials: true,
				headers: {
					"x-csrf-token": csrfToken,
				},
				validateStatus: () => true, // Accept all status codes
			},
		);

		console.log("[RefreshToken] Response status:", response.status);
		console.log("[RefreshToken] Response data:", response.data);

		// Check if refresh was successful
		if (response.status === 200 && response.data.success) {
			console.log("[RefreshToken] Token refresh successful");
			return response.data;
		} else {
			console.error("[RefreshToken] Token refresh failed:", response.data);
			return {
				success: false,
				message: response.data?.message || "Token refresh failed",
			};
		}
	} catch (error) {
		console.error("[RefreshToken] Error refreshing token:", error);
		return {
			success: false,
			message: "Token refresh request failed",
		};
	}
};
