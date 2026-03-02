import { frontendAxios } from "@/config/axios";
import { PlanCapabilities, PlanType } from "@/common/types/plan.types";
import { useQuery } from "@tanstack/react-query";

export interface OverviewAnalyticsData {
	widget: {
		totalViews: number;
		totalMessages: number;
		uniqueVisitors: number;
		engagementRate: number;
		messagesPerView: number;
	};
	conversations: {
		totalSessions: number;
		avgMessagesPerSession: number;
		conversationsUsed: number;
		conversationsLimit: number | null;
		conversationsRemaining: number | null;
		isApproachingLimit: boolean;
		isAtLimit: boolean;
		planType: PlanType;
		capabilities: PlanCapabilities;
		resetDate: string;
	};
	knowledgeBase: {
		totalWebsites: number;
		totalPages: number;
		totalDocuments: number;
		totalChunks: number;
	};
	sessionInsights: {
		avgSessionDurationMinutes: number;
		bounceSessions: number;
		bounceRate: number;
		activeDaysLast7: number;
	};
	ratings: {
		totalRatings: number;
		thumbsUp: number;
		thumbsDown: number;
		positiveRate: number;
	};
	activityLast7Days: Array<{
		date: string;
		totalEvents: number;
	}>;
}

async function fetchOverviewAnalytics(): Promise<OverviewAnalyticsData> {
	const response = await frontendAxios.get<any>("/auth/overview/analytics");

	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch overview analytics");
	}

	return response.data?.data;
}

export function useOverviewAnalytics() {
	return useQuery({
		queryKey: ["overview-analytics"],
		queryFn: fetchOverviewAnalytics,
		staleTime: 5 * 60 * 1000,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
	});
}
