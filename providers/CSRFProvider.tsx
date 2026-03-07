"use client";

import { fetchCSRFToken } from "@/lib/csrf";
import { useQuery } from "@tanstack/react-query";
import React, { createContext, useContext } from "react";

interface CSRFContextType {
	csrfToken: string | null;
	isLoading: boolean;
	error: Error | null;
	refetch: () => void;
}

const CSRFContext = createContext<CSRFContextType | undefined>(undefined);

export function CSRFProvider({ children }: { children: React.ReactNode }) {
	const { data, isLoading, error, refetch } = useQuery({
		queryKey: ["csrf-token"],
		queryFn: fetchCSRFToken,
		staleTime: 1000 * 60 * 60, // 1 hour - CSRF tokens are usually long-lived
		gcTime: 1000 * 60 * 60 * 2, // 2 hours
		retry: (failureCount, err) => {
			const status = typeof err === "object" && err !== null && "status" in err ? Number(err.status) : undefined;
			// Do not spam backend on definitive auth/rate-limit responses.
			if (status === 401 || status === 403 || status === 429) return false;
			return failureCount < 2;
		},
		retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
		refetchOnWindowFocus: false, // Don't refetch on window focus
		refetchOnReconnect: true, // Refetch when reconnecting
	});

	const csrfToken = data?.csrfToken || null;

	return (
		<CSRFContext.Provider
			value={{
				csrfToken,
				isLoading,
				error: error as Error | null,
				refetch,
			}}
		>
			{children}
		</CSRFContext.Provider>
	);
}

/**
 * Hook to access CSRF token context
 * @returns CSRF context value with token, loading state, error, and refetch function
 * @throws Error if used outside CSRFProvider
 */
export function useCSRF() {
	const context = useContext(CSRFContext);
	if (context === undefined) {
		throw new Error("useCSRF must be used within a CSRFProvider");
	}
	return context;
}
