import { frontendAxios } from "@/config/axios";
import { useQuery } from "@tanstack/react-query";

export interface UsageData {
	planType: "free" | "basic";
	conversationsUsed: number;
	conversationsLimit: number;
	conversationsRemaining: number;
	resetDate: string;
	isApproachingLimit: boolean;
	isAtLimit: boolean;
}

async function fetchUsage(): Promise<UsageData> {
	const response = await frontendAxios.get<any>("/auth/usage");

	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch usage");
	}

	return response.data?.data;
}

export function useUsage() {
	return useQuery({
		queryKey: ["usage"],
		queryFn: fetchUsage,
		refetchInterval: 30000,
	});
}
