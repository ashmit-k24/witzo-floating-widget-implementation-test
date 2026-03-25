"use client";

import { frontendAxios } from "@/config/axios";
import { getCSRFTokenFromCookie } from "@/lib/csrf";
import { tokenRefreshManager } from "@/lib/tokenRefreshManager";
import { queryClient } from "@/providers/QueryProvider";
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

interface AuthProviderProps {
	children: React.ReactNode;
	initialUser?: User | null;
	initialAuthResolved?: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children, initialUser = null, initialAuthResolved = false }: AuthProviderProps) {
	const [user, setUser] = useState<User | null>(initialUser);
	const [isLoading, setIsLoading] = useState(!initialAuthResolved);
	const refreshUnsubscribeRef = useRef<(() => void) | null>(null);

	// When auth is already resolved on the server, avoid an immediate duplicate /auth/me request from the client.
	const { data: apiUser, isError, isLoading: isApiLoading } = useGetCurrentUser(!initialAuthResolved);

	useEffect(() => {
		if (initialAuthResolved) {
			return;
		}

		const storedUser = localStorage.getItem("witzo_user");
		if (!storedUser) {
			return;
		}

		try {
			const parsedUser = JSON.parse(storedUser) as User;
			setUser(parsedUser);
		} catch (error) {
			if (isDev) {
				console.error("Failed to parse stored user", error);
			}
			localStorage.removeItem("witzo_user");
		}
	}, [initialAuthResolved]);

	useEffect(() => {
		if (!initialAuthResolved) {
			return;
		}

		if (initialUser) {
			localStorage.setItem("witzo_user", JSON.stringify(initialUser));
			return;
		}

		localStorage.removeItem("witzo_user");
		localStorage.removeItem("witzo_token_expiry");
	}, [initialAuthResolved, initialUser]);

	useEffect(() => {
		if (isApiLoading) {
			return;
		}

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
	}, [apiUser, isError, isApiLoading]);

	useEffect(() => {
		return () => {
			stopTokenRefresh();
		};
	}, []);

	const startTokenRefresh = (expiresIn: number) => {
		stopTokenRefresh();
		tokenRefreshManager.start(expiresIn);

		refreshUnsubscribeRef.current = tokenRefreshManager.onRefresh((success, newExpiresIn) => {
			if (success) {
				if (newExpiresIn) {
					localStorage.setItem("witzo_token_expiry", newExpiresIn.toString());
					tokenRefreshManager.updateExpiry(newExpiresIn);
				}
				return;
			}

			if (isDev) {
				console.error("[AuthProvider] Token refresh failed, logging out");
			}
			logout();
		});
	};

	const stopTokenRefresh = () => {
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

	const clearClientState = () => {
		// Remove all auth-related local storage keys and cached queries
		localStorage.removeItem("witzo_user");
		localStorage.removeItem("witzo_token_expiry");
		localStorage.removeItem("witzo_system_message_settings");
		localStorage.removeItem("dashboard-theme");
		sessionStorage.clear();
		queryClient.clear();

		// Best-effort removal of any non-HttpOnly cookies accessible to JS
		document.cookie.split(";").forEach((cookie) => {
			const eqPos = cookie.indexOf("=");
			const name = eqPos > -1 ? cookie.slice(0, eqPos).trim() : cookie.trim();
			if (!name) return;
			document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;`;
		});
	};

	const logout = async () => {
		stopTokenRefresh();

		try {
			const response = await frontendAxios.post("/auth/logout");
			// If backend didn't accept the logout, retry with a direct fetch as a fallback
			if (response.status >= 400) {
				await fetch("/api/auth/logout", {
					method: "POST",
					credentials: "include",
					headers: { "x-csrf-token": getCSRFTokenFromCookie() ?? "" },
				});
			}
		} catch (error) {
			if (isDev) {
				console.error("Logout error", error);
			}
		} finally {
			setUser(null);
			clearClientState();
			window.location.href = "/";
		}
	};

	return (
		<AuthContext.Provider
			value={{
				user,
				isLoading,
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
