"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

// Exported so other providers (e.g., AuthProvider) can clear caches on logout.
export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			// Do not retry failed API calls from the frontend by default.
			retry: false,
			refetchOnWindowFocus: false,
			refetchOnReconnect: false,
		},
		mutations: {
			retry: false,
		},
	},
});

export function QueryProvider({ children }: { children: ReactNode }) {
	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
