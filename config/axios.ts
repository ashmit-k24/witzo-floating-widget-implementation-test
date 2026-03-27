import { getCSRFTokenFromCookie } from "@/lib/csrf";
import { handleExpiredOrDeletedSession } from "@/lib/clientSessionCleanup";
import { sanitizeValue } from "@/lib/inputSecurity";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { refreshToken } from "@/providers/refreshToken";
import type { InternalAxiosRequestConfig } from "axios";
import axios from "axios";

// ─── Shared request interceptor helpers ─────────────────────────────────────

const STATE_CHANGING_METHODS = ["post", "put", "patch", "delete"];

/**
 * Applies sanitization and CSRF token injection to an axios instance.
 * Extracted to avoid copy-pasting the same interceptor across all instances.
 */
function applyStandardRequestInterceptor(instance: ReturnType<typeof axios.create>) {
	instance.interceptors.request.use(
		(config) => {
			if (config.data && !(config.data instanceof FormData)) {
				config.data = sanitizeValue(config.data);
			}
			if (config.params) {
				config.params = sanitizeValue(config.params);
			}
			if (STATE_CHANGING_METHODS.includes(config.method?.toLowerCase() ?? "")) {
				const csrfToken = getCSRFTokenFromCookie();
				if (csrfToken) {
					config.headers["x-csrf-token"] = csrfToken;
				}
			}
			return config;
		},
		(error) => Promise.reject(error),
	);
}

// ─── Axios instances ─────────────────────────────────────────────────────────

/**
 * Talks to the Next.js BFF proxy at /api/ which forwards to the backend.
 * Handles 401s with automatic token refresh and request queuing.
 */
export const frontendAxios = axios.create({
	baseURL: "/api/",
	timeout: 20000,
	validateStatus: (_) => true,
	withCredentials: true,
});

/**
 * Secondary backend-facing instance (used server-side via the BFF).
 * Trailing slash is consistent with frontendAxios.
 */
export const backendAxios = axios.create({
	baseURL: "/api/",
	timeout: 20000,
	validateStatus: (_) => true,
	withCredentials: true,
});

/**
 * Scraper-specific instance — longer timeout to allow for large sites.
 * No hard upper limit from the browser perspective; the backend worker
 * enforces per-page timeouts independently.
 */
export const scraperAxios = axios.create({
	baseURL: "/api/",
	timeout: 120000, // 2 minutes for long-running scrape operations
	validateStatus: (_) => true,
	withCredentials: true,
});

/**
 * Direct backend v1 API endpoint. This instance is only safe to use in
 * server-side code (Next.js route handlers) where BACKEND_V1_API_ENDPOINT
 * is available as a non-public env var. Client components must use
 * frontendAxios instead (which goes through the BFF proxy).
 */
export const v1APIAxios = axios.create({
	baseURL: process.env.BACKEND_V1_API_ENDPOINT,
	timeout: 20000,
	validateStatus: (_) => true,
});

// Apply standard request interceptors to all client-facing instances
applyStandardRequestInterceptor(frontendAxios);
applyStandardRequestInterceptor(backendAxios);
applyStandardRequestInterceptor(scraperAxios);

// ─── Token refresh for frontendAxios ─────────────────────────────────────────

// WeakSet tracks request configs that have already been retried,
// avoiding the need for unsafe `(config as any)._retry = true`.
const retriedConfigs = new WeakSet<InternalAxiosRequestConfig>();

let isRefreshing = false;
let failedQueue: Array<{
	resolve: (token?: string) => void;
	reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error);
		} else {
			prom.resolve(token ?? undefined);
		}
	});
	failedQueue = [];
};

const isDev = process.env.NODE_ENV !== "production";

// Response interceptor — handles 401s with queued token refresh
frontendAxios.interceptors.response.use(
	(response) => {
		if (response.status !== 401) {
			return response;
		}

		const originalRequest = response.config;
		const requestUrl = (originalRequest.url ?? "").toLowerCase();

		const skipRefreshPaths = [
			"/auth/me",
			"/auth/login-password",
			"/auth/forgot-password",
			"/auth/request-code",
			"/auth/reset-password",
			"/auth/verify",
			"/auth/refresh",
			"/auth/csrf-token",
			"/auth/google",
			"/auth/google/callback",
			"/auth/google/verify",
		];

		if (skipRefreshPaths.some((path) => requestUrl.includes(path))) {
			return response;
		}

		if (
			response.data?.code === "NO_REFRESH_TOKEN" ||
			response.data?.message === "Refresh token not found" ||
			response.data?.message === "Not authenticated"
		) {
			handleExpiredOrDeletedSession();
			return response;
		}

		// Already retried this exact request — don't loop
		if (retriedConfigs.has(originalRequest)) {
			return response;
		}

		if (isRefreshing) {
			return new Promise((resolve, reject) => {
				failedQueue.push({
					resolve: () => resolve(frontendAxios(originalRequest)),
					reject,
				});
			});
		}

		retriedConfigs.add(originalRequest);
		isRefreshing = true;

		return new Promise((resolve) => {
			refreshToken()
				.then((data) => {
					if (data.success) {
						if (data.expiresIn) {
							localStorage.setItem("witzo_token_expiry", data.expiresIn.toString());
							tokenRefreshManager.updateExpiry(data.expiresIn);
						}
						processQueue(null, data.access_token);
						resolve(frontendAxios(originalRequest));
					} else {
						if (isDev) {
							console.error("[Axios] Token refresh failed:", data.message);
						}
						handleExpiredOrDeletedSession();
						processQueue(new Error("Refresh failed"), null);
						resolve(response);
					}
				})
				.catch((err) => {
					if (isDev) {
						console.error("[Axios] Token refresh error:", err);
					}
					handleExpiredOrDeletedSession();
					processQueue(err, null);
					resolve(response);
				})
				.finally(() => {
					isRefreshing = false;
				});
		});
	},
	(error) => {
		if (isDev) {
			console.error("[Axios] Network error:", error);
		}
		return Promise.reject(error);
	},
);
