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
		const logEnabled = process.env.NODE_ENV !== "production";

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

		// Check if refresh was successful
		if (response.status === 200 && response.data.success) {
			return {
				success: response.data.success,
				message: response.data.message,
				access_token: response.data.accessToken || response.data.access_token,
				expiresIn: response.data.expiresIn,
			};
		}

		if (response.status === 401 && response.data?.code === "NO_REFRESH_TOKEN") {
			return {
				success: false,
				message: "Not authenticated",
			};
		}

		if (logEnabled) {
			console.error("[RefreshToken] Token refresh failed:", response.data);
		}

		return {
			success: false,
			message: response.data?.message || "Token refresh failed",
		};
	} catch (error) {
		if (process.env.NODE_ENV !== "production") {
			console.error("[RefreshToken] Error refreshing token:", error);
		}
		return {
			success: false,
			message: "Token refresh request failed",
		};
	}
};
