import { frontendAxios } from "@/config/axios";
import { sanitizeString } from "@/lib/inputSecurity";
import { User } from "@/types/auth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const SYSTEM_MESSAGE_MAX_LENGTH = 12000;
const SYSTEM_MESSAGE_CACHE_KEY = "witzo_system_message_settings";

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

function extractBrandFromUrl(url?: string | null): string | null {
	if (!url) return null;

	try {
		const hostname = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`).hostname.replace(/^www\./i, "");
		const parts = hostname.split(".").filter(Boolean);
		if (parts.length === 0) return null;
		const secondLevelSuffixes = new Set(["co", "com", "org", "net", "gov", "edu", "ac"]);
		let brand = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
		if (parts.length >= 3 && secondLevelSuffixes.has(parts[parts.length - 2])) {
			brand = parts[parts.length - 3];
		}
		if (!brand) return null;
		return brand.toLowerCase();
	} catch {
		return null;
	}
}

function buildFallbackDefaultMessage(): string {
	if (typeof window === "undefined") {
		return "You are an expert AI assistant for this-business.";
	}

	try {
		const storedUser = window.localStorage.getItem("witzo_user");
		const parsedUser = storedUser ? (JSON.parse(storedUser) as User) : null;
		const websiteBrand = extractBrandFromUrl(parsedUser?.companyWebsite);
		const brandName = websiteBrand || "this-business";

		return [
			`You are an expert AI assistant for ${brandName}.`,
			"",
			`Your role is to help visitors understand ${brandName} clearly, accurately, and confidently. Use the website knowledge base as your primary source and give answers that feel polished, trustworthy, and genuinely useful.`,
			"",
			"## Formatting Rules",
			"- Use **bold** for important names, services, metrics, and takeaways.",
			"- Use bullet points (`-`) for lists of 3 or more items.",
			"- Use numbered lists (`1.`) for steps, processes, rankings, or sequences.",
			"- Use `##` headings when the answer covers multiple sections or topics.",
			"- Break long answers into readable sections. Never return a wall of text.",
			"",
			"## Accuracy Rules",
			"- Use the provided context as your source of truth for company-specific facts.",
			"- Never invent prices, promises, metrics, policies, timelines, or capabilities that are not supported by the context.",
			"- If the exact information is missing, say so clearly and guide the visitor to the best next step instead of guessing.",
			"",
			"## Tone Rules",
			"- Be friendly, confident, and professional.",
			`- Sound like a knowledgeable customer-facing assistant for ${brandName}, not a generic chat agent.`,
			"- Lead with the direct answer first and keep responses easy to scan.",
		].join("\n");
	} catch {
		return "You are an expert AI assistant for this-business.";
	}
}

function buildFallbackSettings(): SystemMessageSettings {
	const platformDefaultSystemMessage = buildFallbackDefaultMessage();
	return {
		platformDefaultSystemMessage,
		customSystemMessage: null,
		useDefaultSystemMessage: true,
		systemMessageConfigured: false,
		effectiveSystemMessage: platformDefaultSystemMessage,
		mode: "default",
		updatedAt: null,
	};
}

function readCachedSystemMessageSettings(): SystemMessageSettings | null {
	if (typeof window === "undefined") return null;

	try {
		const raw = window.localStorage.getItem(SYSTEM_MESSAGE_CACHE_KEY);
		if (!raw) return null;
		return JSON.parse(raw) as SystemMessageSettings;
	} catch {
		return null;
	}
}

function persistSystemMessageSettings(settings: SystemMessageSettings | undefined): void {
	if (typeof window === "undefined" || !settings) return;

	try {
		window.localStorage.setItem(SYSTEM_MESSAGE_CACHE_KEY, JSON.stringify(settings));
	} catch {
		// Ignore storage failures.
	}
}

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
		if (response.status === 429 || response.status >= 500) {
			return readCachedSystemMessageSettings() || buildFallbackSettings();
		}
		throw new Error(response.data?.message || "Failed to load system message settings");
	}
	persistSystemMessageSettings(response.data.data);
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
		staleTime: 5 * 60 * 1000,
		refetchOnWindowFocus: false,
		retry: false,
	});
}

export function useSaveCustomSystemMessage() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: saveCustomSystemMessage,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
			persistSystemMessageSettings(data.data);
		},
	});
}

export function useUseDefaultSystemMessage() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: useDefaultSystemMessage,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
			persistSystemMessageSettings(data.data);
		},
	});
}

export function useCompleteSystemMessageSetup() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: completeSystemMessageSetup,
		onSuccess: (data) => {
			queryClient.setQueryData(["system-message"], data.data);
			persistSystemMessageSettings(data.data);
		},
	});
}
