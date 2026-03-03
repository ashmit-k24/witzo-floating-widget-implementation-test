"use client";

import { frontendAxios } from "@/config/axios";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { useGetCurrentUser } from "@/providers/getCurrentUser";
import { User } from "@/types/auth";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

const isDev = process.env.NODE_ENV !== "production";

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
	// isLoading stays true until the server has confirmed (or denied) the session.
	// isAuthenticated is derived from BOTH user AND !isLoading, so it never briefly
	// returns true from a stale localStorage value before the API call resolves.
	const [isLoading, setIsLoading] = useState(true);
	const refreshUnsubscribeRef = useRef<(() => void) | null>(null);

	// Validate session against the server
	const { data: apiUser, isError, isLoading: isApiLoading } = useGetCurrentUser();

	useEffect(() => {
		// Pre-populate user from localStorage for optimistic UI (avatars, names, etc.)
		// but isAuthenticated remains false until API confirms — see context value below.
		const storedUser = localStorage.getItem("witzo_user");
		if (storedUser) {
			try {
				const parsedUser = JSON.parse(storedUser);
				setUser(parsedUser);
			} catch (e) {
				if (isDev) console.error("Failed to parse stored user", e);
				localStorage.removeItem("witzo_user");
			}
		}
	}, []);

	// Sync with API result
	useEffect(() => {
		if (!isApiLoading) {
			if (apiUser) {
				setUser(apiUser);
				localStorage.setItem("witzo_user", JSON.stringify(apiUser));

				const storedExpiry = localStorage.getItem("witzo_token_expiry");
				const expiresIn = storedExpiry ? parseInt(storedExpiry, 10) : 900;
				startTokenRefresh(expiresIn);
			} else if (isError || apiUser === null) {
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
		if (isDev) console.log("[AuthProvider] Starting token refresh manager with expiresIn:", expiresIn);

		stopTokenRefresh();
		tokenRefreshManager.start(expiresIn);

		refreshUnsubscribeRef.current = tokenRefreshManager.onRefresh((success, newExpiresIn) => {
			if (success) {
				if (isDev) console.log("[AuthProvider] Token refreshed successfully");
				if (newExpiresIn) {
					localStorage.setItem("witzo_token_expiry", newExpiresIn.toString());
					tokenRefreshManager.updateExpiry(newExpiresIn);
				}
			} else {
				if (isDev) console.error("[AuthProvider] Token refresh failed, logging out");
				logout();
			}
		});
	};

	const stopTokenRefresh = () => {
		if (isDev) console.log("[AuthProvider] Stopping token refresh manager");
		tokenRefreshManager.stop();

		if (refreshUnsubscribeRef.current) {
			refreshUnsubscribeRef.current();
			refreshUnsubscribeRef.current = null;
		}
	};

	const login = (userData: User, expiresIn?: number) => {
		setUser(userData);
		localStorage.setItem("witzo_user", JSON.stringify(userData));

		if (expiresIn) {
			localStorage.setItem("witzo_token_expiry", expiresIn.toString());
			startTokenRefresh(expiresIn);
		} else {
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
		stopTokenRefresh();

		try {
			await frontendAxios.post("/auth/logout");
		} catch (error) {
			if (isDev) console.error("Logout error", error);
		} finally {
			setUser(null);
			localStorage.removeItem("witzo_user");
			localStorage.removeItem("witzo_token_expiry");
			window.location.href = "/";
		}
	};

	return (
		<AuthContext.Provider
			value={{
				user,
				isLoading,
				// isAuthenticated is false during the initial server validation window
				// to prevent premature access to protected routes from stale localStorage.
				isAuthenticated: !!user && !isLoading,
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
