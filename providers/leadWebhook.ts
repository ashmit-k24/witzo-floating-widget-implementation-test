import { frontendAxios } from "@/config/axios";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type LeadWebhookConfig = {
	id: string;
	webhookUrl: string;
	isActive: boolean;
	hasSigningSecret: boolean;
	createdAt: string;
	updatedAt: string;
};

export type LeadWebhookEvent = {
	id: string;
	leadId: string | null;
	eventType: string;
	status: "pending" | "processing" | "retrying" | "delivered" | "dead";
	attempts: number;
	maxAttempts: number;
	nextAttemptAt: string;
	lastError: string | null;
	responseStatus: number | null;
	lastAttemptAt: string | null;
	deliveredAt: string | null;
	createdAt: string;
};

type ApiResponse<T> = {
	success: boolean;
	message?: string;
	data?: T;
};

async function fetchWebhookConfig(): Promise<LeadWebhookConfig | null> {
	const response = await frontendAxios.get<ApiResponse<LeadWebhookConfig>>("/auth/leads/webhook");
	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch webhook config");
	}
	return response.data?.data ?? null;
}

async function saveWebhookConfig(payload: {
	webhookUrl?: string;
	isActive?: boolean;
	rotateSecret?: boolean;
}): Promise<LeadWebhookConfig> {
	const webhookUrl = typeof payload.webhookUrl === "string" ? sanitizeString(payload.webhookUrl) : undefined;
	const requestPayload = {
		...payload,
		webhookUrl,
	};
	const response = await frontendAxios.put<ApiResponse<LeadWebhookConfig>>("/auth/leads/webhook", requestPayload);
	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to save webhook config");
	}
	if (!response.data?.data) {
		throw new Error("Invalid server response");
	}
	return response.data.data;
}

async function sendWebhookTest(): Promise<void> {
	const response = await frontendAxios.post<ApiResponse<null>>("/auth/leads/webhook/test");
	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to send test event");
	}
}

async function fetchWebhookEvents(limit = 50): Promise<LeadWebhookEvent[]> {
	const response = await frontendAxios.get<ApiResponse<LeadWebhookEvent[]>>(
		`/auth/leads/webhook/events?limit=${limit}`,
	);
	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to fetch webhook events");
	}
	return response.data?.data ?? [];
}

async function retryWebhookEvent(eventId: string): Promise<void> {
	const response = await frontendAxios.post<ApiResponse<null>>(`/auth/leads/webhook/events/${eventId}/retry`);
	if (response.status !== 200) {
		throw new Error(response.data?.message || "Failed to retry webhook event");
	}
}

export function useLeadWebhookConfig(enabled = true) {
	return useQuery({
		queryKey: ["leadWebhookConfig"],
		queryFn: fetchWebhookConfig,
		staleTime: 60_000,
		enabled,
	});
}

export function useSaveLeadWebhookConfig() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: saveWebhookConfig,
		onSuccess: (data) => {
			queryClient.setQueryData(["leadWebhookConfig"], data);
		},
	});
}

export function useSendLeadWebhookTest() {
	return useMutation({
		mutationFn: sendWebhookTest,
	});
}

export function useLeadWebhookEvents(limit = 50, enabled = true) {
	return useQuery({
		queryKey: ["leadWebhookEvents", limit],
		queryFn: () => fetchWebhookEvents(limit),
		refetchInterval: 20_000,
		enabled,
	});
}

export function useRetryLeadWebhookEvent() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: retryWebhookEvent,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["leadWebhookEvents"],
			});
		},
	});
}
