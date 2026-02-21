"use client";

import { frontendAxios } from "@/config/axios";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { useGetCurrentUser } from "@/providers/getCurrentUser";
import { User } from "@/types/auth";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface AuthContextType {
	user: User | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	login: (user: User, expiresIn?: number) => void;
	updateUser: (updates: Partial<User>) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const refreshUnsubscribeRef = useRef<(() => void) | null>(null);

	// Attempt to fetch user from API to validate session
	const { data: apiUser, isError, isLoading: isApiLoading } = useGetCurrentUser();

	useEffect(() => {
		// 1. Try to load from localStorage first (for speed/optimistic UI)
		const storedUser = localStorage.getItem("witzo_user");
		if (storedUser) {
			try {
				const parsedUser = JSON.parse(storedUser);
				setUser(parsedUser);
			} catch (e) {
				console.error("Failed to parse stored user", e);
				localStorage.removeItem("witzo_user");
			}
		}
	}, []);

	// 2. Sync with API result
	useEffect(() => {
		if (!isApiLoading) {
			if (apiUser) {
				// Valid session confirms user
				setUser(apiUser);
				localStorage.setItem("witzo_user", JSON.stringify(apiUser));

				// Start token refresh manager with default expiry (15 minutes = 900 seconds)
				// This will be updated when we get actual expiresIn from login/refresh responses
				const storedExpiry = localStorage.getItem("witzo_token_expiry");
				const expiresIn = storedExpiry ? parseInt(storedExpiry, 10) : 900;
				startTokenRefresh(expiresIn);
			} else if (isError || apiUser === null) {
				// Failed session (even after refresh retry) means logout
				setUser(null);
				localStorage.removeItem("witzo_user");
				stopTokenRefresh();
			}
			setIsLoading(false);
		}
	}, [apiUser, isError, isApiLoading]);

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			stopTokenRefresh();
		};
	}, []);

	const startTokenRefresh = (expiresIn: number) => {
		console.log("[AuthProvider] Starting token refresh manager with expiresIn:", expiresIn);

		// Stop any existing refresh
		stopTokenRefresh();

		// Start the token refresh manager
		tokenRefreshManager.start(expiresIn);

		// Subscribe to refresh events
		refreshUnsubscribeRef.current = tokenRefreshManager.onRefresh((success, newExpiresIn) => {
			if (success) {
				console.log("[AuthProvider] Token refreshed successfully");
				if (newExpiresIn) {
					localStorage.setItem("witzo_token_expiry", newExpiresIn.toString());
					tokenRefreshManager.updateExpiry(newExpiresIn);
				}
			} else {
				console.error("[AuthProvider] Token refresh failed, logging out");
				// Token refresh failed, user needs to re-authenticate
				logout();
			}
		});
	};

	const stopTokenRefresh = () => {
		console.log("[AuthProvider] Stopping token refresh manager");
		tokenRefreshManager.stop();

		if (refreshUnsubscribeRef.current) {
			refreshUnsubscribeRef.current();
			refreshUnsubscribeRef.current = null;
		}
	};

	const login = (userData: User, expiresIn?: number) => {
		setUser(userData);
		localStorage.setItem("witzo_user", JSON.stringify(userData));

		// Start automatic token refresh if we have expiry info
		if (expiresIn) {
			localStorage.setItem("witzo_token_expiry", expiresIn.toString());
			startTokenRefresh(expiresIn);
		} else {
			// Default to 15 minutes if not provided
			startTokenRefresh(900);
		}
	};

	const updateUser = (updates: Partial<User>) => {
		setUser((prev) => {
			if (!prev) return prev;
			const merged = { ...prev, ...updates };
			localStorage.setItem("witzo_user", JSON.stringify(merged));
			return merged;
		});
	};

	const logout = async () => {
		// Stop token refresh first
		stopTokenRefresh();

		try {
			// Call logout endpoint to clear server-side session
			await frontendAxios.post("/auth/logout");
		} catch (error) {
			console.error("Logout error", error);
		} finally {
			setUser(null);
			localStorage.removeItem("witzo_user");
			localStorage.removeItem("witzo_token_expiry");
			// Redirect to home page
			window.location.href = "/";
		}
	};

	return (
		<AuthContext.Provider
			value={{
				user,
				isLoading,
				isAuthenticated: !!user,
				login,
				updateUser,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}

export function useAuth() {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
}
