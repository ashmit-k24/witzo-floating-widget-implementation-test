import { frontendAxios } from "@/config/axios";
import { User } from "@/types/auth";
import { useQuery } from "@tanstack/react-query";

/**
 * Fetch the current user profile (GET /auth/me)
 */
export const getCurrentUser = async (): Promise<User | null> => {
	try {
		const logEnabled = process.env.NODE_ENV !== "production";
		if (logEnabled) {
			console.log("[GetCurrentUser] Fetching current user...");
		}
		const response = await frontendAxios.get<{ user: any }>("/auth/me");

		if (logEnabled) {
			console.log("[GetCurrentUser] Response status:", response.status);
			console.log("[GetCurrentUser] Response data:", response.data);
		}

		// Check if the response is successful
		if (response.status === 200 && response.data?.user) {
			if (logEnabled) {
				console.log("[GetCurrentUser] User fetched successfully");
			}
			return response.data.user;
		}
		if (response.status === 401) {
			return null;
		}
		if (logEnabled && response.status !== 401) {
			console.error("[GetCurrentUser] Failed to fetch user, status:", response.status);
		}
		throw new Error("Failed to fetch user");
	} catch (error) {
		if (process.env.NODE_ENV !== "production") {
			console.error("[GetCurrentUser] Error fetching current user:", error);
		}
		throw error;
	}
};

/**
 * Hook to fetch current user
 */
export const useGetCurrentUser = (enabled: boolean = true) => {
	return useQuery({
		queryKey: ["currentUser"],
		queryFn: getCurrentUser,
		retry: false, // Don't retry if it fails (401 handled by interceptor, passing error up means logout)
		enabled,
	});
};
