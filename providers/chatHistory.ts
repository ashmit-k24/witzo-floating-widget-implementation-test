import { frontendAxios } from "@/config/axios";
import { PlanType } from "@/common/types/plan.types";
import { useQuery } from "@tanstack/react-query";

export interface ChatSessionSummary {
	sessionId: string;
	customerName?: string;
	customerEmail?: string;
	location?: string;
	timezone?: string;
	referringPage?: string;
	messageCount: number;
	createdAt: string;
	updatedAt: string;
	lastMessage: string | null;
}

export interface ChatSessionMessage {
	role: "user" | "assistant" | "system";
	content: string;
	timestamp: string;
}

export interface ChatSessionDetail {
	sessionId: string;
	customerName?: string;
	customerEmail?: string;
	location?: string;
	timezone?: string;
	referringPage?: string;
	messageCount: number;
	createdAt: string;
	updatedAt: string;
	messages: ChatSessionMessage[];
}

export interface ChatSessionsResponse {
	sessions: ChatSessionSummary[];
	meta?: {
		planType: PlanType;
		maxVisibleSessions: number | null;
	};
}

async function fetchChatSessions(): Promise<ChatSessionsResponse> {
	const response = await frontendAxios.get<any>("/auth/chat/sessions");

	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch chat sessions");
	}

	return {
		sessions: response.data?.data || [],
		meta: response.data?.meta,
	};
}

async function fetchChatSession(sessionId: string): Promise<ChatSessionDetail> {
	const response = await frontendAxios.get<any>(`/auth/chat/session/${sessionId}`);

	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch chat session");
	}

	return response.data?.data;
}

export function useChatSessions() {
	return useQuery({
		queryKey: ["chatSessions"],
		queryFn: fetchChatSessions,
	});
}

export function useChatSession(sessionId: string, enabled: boolean) {
	return useQuery({
		queryKey: ["chatSession", sessionId],
		queryFn: () => fetchChatSession(sessionId),
		enabled,
	});
}
