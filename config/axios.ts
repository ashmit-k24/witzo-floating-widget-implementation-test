import { getCSRFTokenFromCookie } from "@/lib/csrf";
import { sanitizeValue } from "@/lib/inputSecurity";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { refreshToken } from "@/providers/refreshToken";
import axios from "axios";

/**
 * Axios client that should be used by the front end of the application.
 * This instance will talk directly to the nextjs backend.
 */
export const frontendAxios = axios.create({
	baseURL: "/api/",
	timeout: 20000,
	validateStatus: (_) => true,
	withCredentials: true,
});

export const scraperAxios = axios.create({
	baseURL: "/api/",
	// timeout: 20000,
	validateStatus: (_) => true,
	withCredentials: true,
});
// Add CSRF token to all POST, PUT, PATCH, DELETE requests
frontendAxios.interceptors.request.use(
	(config) => {
		if (config.data && !(config.data instanceof FormData)) {
			config.data = sanitizeValue(config.data);
		}
		if (config.params) {
			config.params = sanitizeValue(config.params);
		}
		// Only add CSRF token for state-changing methods
		if (["post", "put", "patch", "delete"].includes(config.method?.toLowerCase() || "")) {
			const csrfToken = getCSRFTokenFromCookie();
			if (csrfToken) {
				config.headers["x-csrf-token"] = csrfToken;
			}
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

// Variables for token refresh queueing
let isRefreshing = false;
let failedQueue: Array<{
	resolve: (token?: string) => void;
	reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error);
		} else {
			prom.resolve(token || undefined);
		}
	});

	failedQueue = [];
};

// Response interceptor for handling 401s and token refresh
frontendAxios.interceptors.response.use(
	(response) => {
		const logEnabled = process.env.NODE_ENV !== "production";
		if (logEnabled) {
			console.log(`[Axios] Response status: ${response.status} for ${response.config.url}`);
			if (response.data) {
				console.log(`[Axios] Response data:`, response.data);
			}
		}

		if (response.status === 401) {
			const originalRequest = response.config;
			const requestUrl = (originalRequest.url || "").toLowerCase();
			const skipRefreshPaths = [
				"/auth/me",
				"/auth/request-code",
				"/auth/verify",
				"/auth/refresh",
				"/auth/csrf-token",
				"/auth/google",
				"/auth/google/callback",
			];
			const shouldSkipRefresh = skipRefreshPaths.some((path) => requestUrl.includes(path));

			if (shouldSkipRefresh) {
				if (logEnabled) {
					console.log("[Axios] Skipping refresh for auth endpoint:", requestUrl);
				}
				return response;
			}

			if (response.data?.code === "NO_REFRESH_TOKEN" || response.data?.message === "Refresh token not found") {
				if (logEnabled) {
					console.log("[Axios] No refresh token available; skipping refresh.");
				}
				return response;
			}

			// If this was a retry already, fail
			if ((originalRequest as any)._retry) {
				if (logEnabled) {
					console.log("[Axios] Request already retried, returning 401");
				}
				return response; // Or throw error
			}

			if (isRefreshing) {
				if (logEnabled) {
					console.log("[Axios] Token refresh already in progress, queuing request...");
				}
				return new Promise((resolve, reject) => {
					failedQueue.push({
						resolve: (token) => {
							if (logEnabled) {
								console.log("[Axios] Retrying queued request after refresh");
							}
							// Retry original request
							resolve(frontendAxios(originalRequest));
						},
						reject: (err) => {
							if (logEnabled) {
								console.log("[Axios] Queued request failed:", err);
							}
							reject(err);
						},
					});
				});
			}

			(originalRequest as any)._retry = true;
			isRefreshing = true;
			if (logEnabled) {
				console.log("[Axios] Starting token refresh process...");
			}

			return new Promise((resolve, reject) => {
				refreshToken()
					.then((data) => {
						if (logEnabled) {
							console.log("[Axios] Refresh token response:", data);
						}
						if (data.success) {
							if (logEnabled) {
								console.log("[Axios] Token refresh successful, retrying original request");
							}

							// Update token refresh manager with new expiry time
							if (data.expiresIn) {
								if (logEnabled) {
									console.log("[Axios] Updating token refresh manager with expiresIn:", data.expiresIn);
								}
								localStorage.setItem("witzo_token_expiry", data.expiresIn.toString());
								tokenRefreshManager.updateExpiry(data.expiresIn);
							}

							processQueue(null, data.access_token);
							resolve(frontendAxios(originalRequest));
						} else {
							// Refresh failed, maybe logout
							if (logEnabled) {
								console.error("[Axios] Token refresh failed:", data.message);
							}
							processQueue(new Error("Refresh failed"), null);
							// Optionally redirect to login
							// window.location.href = '/login';
							// But better to handle in UI components observing 401s
							resolve(response); // Return 401 response so UI knows
						}
					})
					.catch((err) => {
						if (logEnabled) {
							console.error("[Axios] Token refresh error:", err);
						}
						processQueue(err, null);
						resolve(response); // Return original 401 response
					})
					.finally(() => {
						if (logEnabled) {
							console.log("[Axios] Token refresh process completed");
						}
						isRefreshing = false;
					});
			});
		}

		return response;
	},
	(error) => {
		// This block might run if request fails completely (network error etc)
		// Or if validateStatus was default (false for 401).
		// Since we handle 401 in success block due to validateStatus: true,
		// this mainly catches network errors.
		if (process.env.NODE_ENV !== "production") {
			console.error("[Axios] Request error:", error);
		}
		return Promise.reject(error);
	},
);

export const backendAxios = axios.create({
	baseURL: "/api",
	timeout: 20000,
	validateStatus: (_) => true,
	withCredentials: true,
});

// Add CSRF token interceptor to backendAxios as well
backendAxios.interceptors.request.use(
	(config) => {
		if (config.data && !(config.data instanceof FormData)) {
			config.data = sanitizeValue(config.data);
		}
		if (config.params) {
			config.params = sanitizeValue(config.params);
		}
		if (["post", "put", "patch", "delete"].includes(config.method?.toLowerCase() || "")) {
			const csrfToken = getCSRFTokenFromCookie();
			if (csrfToken) {
				config.headers["x-csrf-token"] = csrfToken;
			}
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

scraperAxios.interceptors.request.use(
	(config) => {
		if (config.data && !(config.data instanceof FormData)) {
			config.data = sanitizeValue(config.data);
		}
		if (config.params) {
			config.params = sanitizeValue(config.params);
		}
		if (["post", "put", "patch", "delete"].includes(config.method?.toLowerCase() || "")) {
			const csrfToken = getCSRFTokenFromCookie();
			if (csrfToken) {
				config.headers["x-csrf-token"] = csrfToken;
			}
		}
		return config;
	},
	(error) => Promise.reject(error),
);

/**
 * Axios client that should be used by the backend end of the application.
 * This instance will talk directly to the nextjs backend.
 */
export const v1APIAxios = axios.create({
	baseURL: process.env.BACKEND_V1_API_ENDPOINT,
	timeout: 20000,
	validateStatus: (_) => true,
});
