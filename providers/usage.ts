import { frontendAxios } from "@/config/axios";
import { PlanCapabilities, PlanType } from "@/common/types/plan.types";
import { useQuery } from "@tanstack/react-query";

export interface UsageData {
	planType: PlanType;
	conversationsUsed: number;
	conversationsLimit: number | null;
	conversationsRemaining: number | null;
	resetDate: string;
	isApproachingLimit: boolean;
	isAtLimit: boolean;
	capabilities: PlanCapabilities;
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
		staleTime: 5 * 60 * 1000,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
	});
}
