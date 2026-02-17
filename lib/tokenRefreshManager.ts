/**
 * Token Refresh Manager
 *
 * Manages automatic token refresh to prevent session expiration.
 * Features:
 * - Proactive refresh before token expiry
 * - Visibility API integration (pause when tab hidden)
 * - Activity-based refresh scheduling
 * - Graceful error handling
 */

import { refreshToken } from "@/providers/refreshToken";

type TokenRefreshCallback = (success: boolean, expiresIn?: number) => void;

class TokenRefreshManager {
	private refreshTimer: NodeJS.Timeout | null = null;
	private expiresIn: number = 0; // Token expiry time in seconds
	private refreshThreshold: number = 0.8; // Refresh at 80% of expiry time
	private isRefreshing: boolean = false;
	private callbacks: Set<TokenRefreshCallback> = new Set();
	private visibilityChangeHandler: (() => void) | null = null;
	private lastRefreshTime: number = 0;
	private minRefreshInterval: number = 60000; // Minimum 60 seconds between refreshes

	/**
	 * Initialize the token refresh manager
	 * @param expiresIn Token expiry time in seconds
	 * @param refreshThreshold Refresh at this percentage of expiry (default 0.8 = 80%)
	 */
	start(expiresIn: number, refreshThreshold: number = 0.8): void {
		console.log(`[TokenRefreshManager] Starting with expiresIn: ${expiresIn}s, threshold: ${refreshThreshold * 100}%`);

		this.expiresIn = expiresIn;
		this.refreshThreshold = refreshThreshold;
		this.lastRefreshTime = Date.now();

		// Clear any existing timer
		this.stop();

		// Set up visibility change listener
		this.setupVisibilityListener();

		// Schedule the first refresh
		this.scheduleRefresh();
	}

	/**
	 * Stop the token refresh manager
	 */
	stop(): void {
		console.log("[TokenRefreshManager] Stopping...");

		if (this.refreshTimer) {
			clearTimeout(this.refreshTimer);
			this.refreshTimer = null;
		}

		this.removeVisibilityListener();
	}

	/**
	 * Register a callback to be notified of refresh events
	 */
	onRefresh(callback: TokenRefreshCallback): () => void {
		this.callbacks.add(callback);

		// Return unsubscribe function
		return () => {
			this.callbacks.delete(callback);
		};
	}

	/**
	 * Manually trigger a token refresh
	 */
	async refreshNow(): Promise<boolean> {
		console.log("[TokenRefreshManager] Manual refresh triggered");
		return this.performRefresh();
	}

	/**
	 * Update the expiry time (called after successful refresh)
	 */
	updateExpiry(expiresIn: number): void {
		console.log(`[TokenRefreshManager] Updating expiry to ${expiresIn}s`);
		this.expiresIn = expiresIn;
		this.lastRefreshTime = Date.now();

		// Reschedule with new expiry time
		this.scheduleRefresh();
	}

	/**
	 * Check if currently refreshing
	 */
	isCurrentlyRefreshing(): boolean {
		return this.isRefreshing;
	}

	/**
	 * Schedule the next refresh
	 */
	private scheduleRefresh(): void {
		// Clear existing timer
		if (this.refreshTimer) {
			clearTimeout(this.refreshTimer);
			this.refreshTimer = null;
		}

		// Calculate when to refresh (at threshold % of expiry time)
		const refreshInMs = this.expiresIn * 1000 * this.refreshThreshold;

		console.log(
			`[TokenRefreshManager] Next refresh scheduled in ${refreshInMs / 1000}s (${this.refreshThreshold * 100}% of ${this.expiresIn}s)`,
		);

		this.refreshTimer = setTimeout(() => {
			this.performRefresh();
		}, refreshInMs);
	}

	/**
	 * Perform the actual token refresh
	 */
	private async performRefresh(): Promise<boolean> {
		// Prevent concurrent refreshes
		if (this.isRefreshing) {
			console.log("[TokenRefreshManager] Refresh already in progress, skipping");
			return false;
		}

		// Rate limiting - prevent refreshes too frequently
		const timeSinceLastRefresh = Date.now() - this.lastRefreshTime;
		if (timeSinceLastRefresh < this.minRefreshInterval) {
			console.log(`[TokenRefreshManager] Too soon since last refresh (${timeSinceLastRefresh}ms), skipping`);
			return false;
		}

		// Skip refresh if tab is hidden
		if (document.hidden) {
			console.log("[TokenRefreshManager] Tab is hidden, deferring refresh");
			// Schedule refresh for when tab becomes visible
			return false;
		}

		this.isRefreshing = true;
		console.log("[TokenRefreshManager] Starting token refresh...");

		try {
			const result = await refreshToken();

			if (result.success) {
				console.log("[TokenRefreshManager] Token refresh successful");
				this.lastRefreshTime = Date.now();
				const nextExpiresIn = result.expiresIn || this.expiresIn;

				// Notify all callbacks
				this.callbacks.forEach((callback) => {
					try {
						callback(true, nextExpiresIn);
					} catch (error) {
						console.error("[TokenRefreshManager] Error in refresh callback:", error);
					}
				});

				// Schedule next refresh with updated expiry
				this.expiresIn = nextExpiresIn;
				this.scheduleRefresh();

				return true;
			} else {
				console.error("[TokenRefreshManager] Token refresh failed:", result.message);

				// Notify all callbacks of failure
				this.callbacks.forEach((callback) => {
					try {
						callback(false);
					} catch (error) {
						console.error("[TokenRefreshManager] Error in failure callback:", error);
					}
				});

				return false;
			}
		} catch (error) {
			console.error("[TokenRefreshManager] Token refresh error:", error);

			// Notify all callbacks of error
			this.callbacks.forEach((callback) => {
				try {
					callback(false);
				} catch (error) {
					console.error("[TokenRefreshManager] Error in error callback:", error);
				}
			});

			return false;
		} finally {
			this.isRefreshing = false;
		}
	}

	/**
	 * Set up visibility change listener
	 */
	private setupVisibilityListener(): void {
		this.visibilityChangeHandler = () => {
			if (!document.hidden) {
				console.log("[TokenRefreshManager] Tab became visible");

				// Calculate time since last refresh
				const timeSinceLastRefresh = Date.now() - this.lastRefreshTime;
				const expectedRefreshTime = this.expiresIn * 1000 * this.refreshThreshold;

				// If we're past the refresh threshold, refresh immediately
				if (timeSinceLastRefresh >= expectedRefreshTime) {
					console.log("[TokenRefreshManager] Missed refresh window while hidden, refreshing now");
					this.performRefresh();
				} else {
					console.log("[TokenRefreshManager] Still within refresh window, maintaining schedule");
				}
			} else {
				console.log("[TokenRefreshManager] Tab became hidden");
			}
		};

		document.addEventListener("visibilitychange", this.visibilityChangeHandler);
	}

	/**
	 * Remove visibility change listener
	 */
	private removeVisibilityListener(): void {
		if (this.visibilityChangeHandler) {
			document.removeEventListener("visibilitychange", this.visibilityChangeHandler);
			this.visibilityChangeHandler = null;
		}
	}

	/**
	 * Get time until next refresh in milliseconds
	 */
	getTimeUntilNextRefresh(): number {
		const timeSinceLastRefresh = Date.now() - this.lastRefreshTime;
		const refreshTime = this.expiresIn * 1000 * this.refreshThreshold;
		return Math.max(0, refreshTime - timeSinceLastRefresh);
	}

	/**
	 * Get time until token expiry in milliseconds
	 */
	getTimeUntilExpiry(): number {
		const timeSinceLastRefresh = Date.now() - this.lastRefreshTime;
		const expiryTime = this.expiresIn * 1000;
		return Math.max(0, expiryTime - timeSinceLastRefresh);
	}
}

// Export singleton instance
export const tokenRefreshManager = new TokenRefreshManager();
