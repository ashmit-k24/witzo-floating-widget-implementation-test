"use client";

import { frontendAxios } from "@/config/axios";
import { useGetCurrentUser } from "@/providers/getCurrentUser";
import { User } from "@/types/auth";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
	user: User | null;
	isLoading: boolean;
	isAuthenticated: boolean;
	login: (user: User) => void;
	logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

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
			} else if (isError) {
				// Failed session (even after refresh retry) means logout
				setUser(null);
				localStorage.removeItem("witzo_user");
			}
			setIsLoading(false);
		}
	}, [apiUser, isError, isApiLoading]);

	const login = (userData: User) => {
		setUser(userData);
		localStorage.setItem("witzo_user", JSON.stringify(userData));
	};

	const logout = async () => {
		try {
			// Call logout endpoint to clear server-side session
			await frontendAxios.post("/auth/logout");
		} catch (error) {
			console.error("Logout error", error);
		} finally {
			setUser(null);
			localStorage.removeItem("witzo_user");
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
