import { frontendAxios } from "@/config/axios";
import { sanitizeString } from "@/lib/inputSecurity";
import { User } from "@/types/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const SYSTEM_MESSAGE_MAX_LENGTH = 12000;

export type SystemMessageSettings = {
	platformDefaultSystemMessage: string;
	customSystemMessage: string | null;
	useDefaultSystemMessage: boolean;
	systemMessageConfigured: boolean;
	effectiveSystemMessage: string;
	mode: "default" | "custom";
	updatedAt: string | null;
};

type SystemMessageResponse = {
	success: boolean;
	message?: string;
	data?: SystemMessageSettings;
	user?: User;
};

function normalizeCustomSystemMessage(value: string): string {
	const normalized = sanitizeString(value);
	if (!normalized) {
		throw new Error("Custom system message cannot be empty");
	}
	if (normalized.length > SYSTEM_MESSAGE_MAX_LENGTH) {
		throw new Error(`Custom system message must be ${SYSTEM_MESSAGE_MAX_LENGTH} characters or less`);
	}
	return normalized;
}

async function getSystemMessage(): Promise<SystemMessageSettings> {
	const response = await frontendAxios.get<SystemMessageResponse>("/auth/system-message");
	if (response.status !== 200 || !response.data?.data) {
		throw new Error(response.data?.message || "Failed to load system message settings");
	}
	return response.data.data;
}

async function saveCustomSystemMessage(input: {
	systemMessage: string;
	completeOnboarding?: boolean;
}): Promise<SystemMessageResponse> {
	const response = await frontendAxios.put<SystemMessageResponse>("/auth/system-message/custom", {
		systemMessage: normalizeCustomSystemMessage(input.systemMessage),
		completeOnboarding: input.completeOnboarding === true,
	});

	if (response.status !== 200 || !response.data?.data) {
		throw new Error(response.data?.message || "Failed to save system message");
	}

	return response.data;
}

async function useDefaultSystemMessage(input?: { completeOnboarding?: boolean }): Promise<SystemMessageResponse> {
	const response = await frontendAxios.post<SystemMessageResponse>("/auth/system-message/use-default", {
		completeOnboarding: input?.completeOnboarding === true,
	});

	if (response.status !== 200 || !response.data?.data) {
		throw new Error(response.data?.message || "Failed to switch to default system message");
	}

	return response.data;
}

async function completeSystemMessageSetup(): Promise<SystemMessageResponse> {
	const response = await frontendAxios.post<SystemMessageResponse>("/auth/system-message/complete");

	if (response.status !== 200 || !response.data?.data) {
		throw new Error(response.data?.message || "Failed to complete system message setup");
	}

	return response.data;
}

export function useSystemMessage() {
	return useQuery({
		queryKey: ["system-message"],
		queryFn: getSystemMessage,
		refetchOnWindowFocus: true,
	});
}

export function useSaveCustomSystemMessage() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: saveCustomSystemMessage,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
		},
	});
}

export function useUseDefaultSystemMessage() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: useDefaultSystemMessage,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
		},
	});
}

export function useCompleteSystemMessageSetup() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: completeSystemMessageSetup,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
		},
	});
}
