import { frontendAxios } from "@/config/axios";
import { SUPPORTED_CHAT_LANGUAGE_CODES } from "@/constants/languages.constants";
import { isValidHttpUrl, normalizeHttpUrl, sanitizeString, sanitizeValue } from "@/lib/inputSecurity";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const ALLOWED_DOMAINS_INPUT_MAX_LENGTH = 500;
export const HEADER_TITLE_MAX_LENGTH = 35;
export const INTRO_TITLE_MAX_LENGTH = 25;
export const INTRO_MESSAGE_MAX_LENGTH = 80;
export const PLACEHOLDER_TEXT_MAX_WORDS = 25;
export const INTRO_ACTION_TEXT_MAX_LENGTH = 25;

// ============================================
// Types
// ============================================

export interface WidgetConfig {
	primaryColor?: string;
	accentColor?: string;
	textColor?: string;
	backgroundColor?: string;
	fontFamily?: string;
	fontSize?: string;
	borderRadius?: string;
	position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
	bubbleIcon?: string;
	welcomeMessage?: string;
	placeholderText?: string;
	headerTitle?: string;
	headerSubtitle?: string;
	showBranding?: boolean;
	enableSoundNotifications?: boolean;
	theme?: "light" | "dark" | "auto";
	defaultLanguage?: string;
	floatingType?: "small" | "compact";
	floatingBtnColor?: string;
	logoIcon?: string;
	// Extended widget appearance
	bannerTextColor?: string;
	closeButtonColor?: string;
	botColor?: string;
	autoOpen?: boolean;
	introTitle?: string;
	introMessage?: string;
	introHelpOptionOneText?: string;
	introHelpOptionOneUrl?: string;
	introHelpOptionTwoText?: string;
	introHelpOptionTwoUrl?: string;
	introPrimaryButtonText?: string;
	introSecondaryButtonText?: string;
	introPrimaryButtonColor?: string;
	introSecondaryButtonColor?: string;
	introPrimaryButtonBackgroundColor?: string;
	introSecondaryButtonBackgroundColor?: string;
	showQuickOptions?: boolean;
	showIntroScreen?: boolean;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[key: string]: any;
}

interface WidgetIconUploadData {
	url: string;
	key: string;
	contentType: string;
	size: number;
}

export interface WidgetFaviconData {
	websiteUrl: string;
	iconUrl: string | null;
}

export interface CreateWidgetRequest {
	widgetName: string;
	allowedDomains?: string[];
	widgetConfig?: WidgetConfig;
}

export interface UpdateWidgetRequest {
	widgetName?: string;
	isActive?: boolean;
	allowedDomains?: string[];
	widgetConfig?: WidgetConfig;
}

export interface WidgetData {
	widgetKey: string;
	widgetName: string;
	isActive: boolean;
	allowedDomains: string[];
	installationStatus?: "installed" | "not_installed";
	installedAt?: string | null;
	installedDomain?: string | null;
	previewOriginToken?: string;
	widgetConfig: WidgetConfig;
	usageCount?: number;
	lastUsedAt?: string;
	createdAt?: string;
	apiBaseUrl?: string;
	embedScriptUrl?: string;
	widgetScriptUrl?: string;
	embedCode: string;
}

interface WidgetResponse {
	success: boolean;
	message?: string;
	data?: WidgetData;
	error?: string;
}

interface WidgetAnalytics {
	totalViews: number;
	totalMessages: number;
	uniqueVisitors: number;

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	events: any[];
}

interface AnalyticsResponse {
	success: boolean;
	data?: WidgetAnalytics;
	error?: string;
}

interface WidgetIconUploadResponse {
	success: boolean;
	message?: string;
	data?: WidgetIconUploadData;
	error?: string;
}

interface WidgetFaviconResponse {
	success: boolean;
	message?: string;
	data?: WidgetFaviconData;
	error?: string;
}

const getWidgetApiErrorMessage = (
	status: number,
	data: { error?: string; message?: string } | undefined,
	fallbackMessage: string,
): string => {
	if (status === 429) {
		return fallbackMessage;
	}

	return data?.error || data?.message || fallbackMessage;
};

const normalizeOptionalHttpUrl = (value: unknown, errorMessage: string): string | undefined => {
	if (typeof value !== "string") return undefined;
	const trimmedValue = value.trim();
	if (!trimmedValue) return "";
	const normalizedUrl = normalizeHttpUrl(trimmedValue);
	if (!isValidHttpUrl(normalizedUrl)) {
		throw new Error(errorMessage);
	}
	return normalizedUrl;
};

const normalizeUnifiedIconConfig = (widgetConfig: WidgetConfig) => {
	const normalizedLogo = normalizeOptionalHttpUrl(widgetConfig.logoIcon, "Invalid widget icon URL");
	const normalizedBubble = normalizeOptionalHttpUrl(widgetConfig.bubbleIcon, "Invalid widget icon URL");
	const normalizedIconCandidates = [normalizedLogo, normalizedBubble].filter(
		(value): value is string => value !== undefined,
	);

	if (normalizedIconCandidates.length === 0) return;

	const normalizedIconSource = normalizedIconCandidates.find(Boolean) ?? "";

	widgetConfig.logoIcon = normalizedIconSource;
	widgetConfig.bubbleIcon = normalizedIconSource;
};

// ============================================
// API Functions
// ============================================

/**
 * Creates a new widget key
 */
async function createWidget(request: CreateWidgetRequest): Promise<WidgetData> {
	const widgetName = sanitizeString(request.widgetName || "");
	if (!widgetName || widgetName.length > 100) {
		throw new Error("Widget name must be between 1 and 100 characters");
	}
	const allowedDomains = (request.allowedDomains || []).map((domain) => sanitizeString(domain)).filter(Boolean);
	const normalizedConfig = sanitizeValue(request.widgetConfig || {});
	const defaultLanguage = (normalizedConfig as WidgetConfig).defaultLanguage;
	if (typeof defaultLanguage === "string" && defaultLanguage) {
		const normalizedLanguage = defaultLanguage.trim().toLowerCase();
		if (!SUPPORTED_CHAT_LANGUAGE_CODES.includes(normalizedLanguage as (typeof SUPPORTED_CHAT_LANGUAGE_CODES)[number])) {
			throw new Error(`Invalid language. Supported values: ${SUPPORTED_CHAT_LANGUAGE_CODES.join(", ")}`);
		}
		(normalizedConfig as WidgetConfig).defaultLanguage = normalizedLanguage;
	}
	const floatingType = (normalizedConfig as WidgetConfig).floatingType;
	if (typeof floatingType === "string" && floatingType) {
		const normalizedFloatingType = floatingType.trim().toLowerCase();
		(normalizedConfig as WidgetConfig).floatingType =
			normalizedFloatingType === "compact" ? "compact" : normalizedFloatingType === "full" ? "compact" : "small";
	}
	normalizeUnifiedIconConfig(normalizedConfig as WidgetConfig);
	const quickLinkFields: Array<[keyof WidgetConfig, string]> = [
		["introHelpOptionOneUrl", "Invalid quick option 1 URL"],
		["introHelpOptionTwoUrl", "Invalid quick option 2 URL"],
	];
	quickLinkFields.forEach(([key, message]) => {
		const normalizedUrl = normalizeOptionalHttpUrl((normalizedConfig as WidgetConfig)[key], message);
		if (normalizedUrl !== undefined) {
			(normalizedConfig as WidgetConfig)[key] = normalizedUrl;
		}
	});
	const payload: CreateWidgetRequest = {
		widgetName,
		widgetConfig: normalizedConfig,
		...(allowedDomains.length > 0 ? { allowedDomains } : {}),
	};
	const response = await frontendAxios.post<WidgetResponse>("/widget/create", payload);

	if (response.status !== 201) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to create widget"));
	}

	if (!response.data?.data) {
		throw new Error("Invalid response from server");
	}

	return response.data.data;
}

/**
 * Fetches the current user's widget key
 */
async function getWidget(): Promise<WidgetData | null> {
	const response = await frontendAxios.get<WidgetResponse>("/widget/key");

	if (response.status === 404) {
		return null; // No widget created yet
	}

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to fetch widget"));
	}

	return response.data?.data || null;
}

/**
 * Updates widget configuration
 */
async function updateWidget(request: UpdateWidgetRequest): Promise<WidgetData> {
	let normalizedWidgetName = request.widgetName;
	if (request.widgetName !== undefined) {
		normalizedWidgetName = sanitizeString(request.widgetName);
		if (!normalizedWidgetName || normalizedWidgetName.length > 100) {
			throw new Error("Widget name must be between 1 and 100 characters");
		}
	}
	const normalizedAllowedDomains =
		request.allowedDomains !== undefined
			? request.allowedDomains.map((domain) => sanitizeString(domain)).filter(Boolean)
			: undefined;

	const normalizedConfig = request.widgetConfig ? sanitizeValue(request.widgetConfig) : undefined;
	if (normalizedConfig) {
		const defaultLanguage = (normalizedConfig as WidgetConfig).defaultLanguage;
		if (typeof defaultLanguage === "string" && defaultLanguage) {
			const normalizedLanguage = defaultLanguage.trim().toLowerCase();
			if (
				!SUPPORTED_CHAT_LANGUAGE_CODES.includes(normalizedLanguage as (typeof SUPPORTED_CHAT_LANGUAGE_CODES)[number])
			) {
				throw new Error(`Invalid language. Supported values: ${SUPPORTED_CHAT_LANGUAGE_CODES.join(", ")}`);
			}
			(normalizedConfig as WidgetConfig).defaultLanguage = normalizedLanguage;
		}
		const floatingType = (normalizedConfig as WidgetConfig).floatingType;
		if (typeof floatingType === "string" && floatingType) {
			const normalizedFloatingType = floatingType.trim().toLowerCase();
			(normalizedConfig as WidgetConfig).floatingType =
				normalizedFloatingType === "compact" ? "compact" : normalizedFloatingType === "full" ? "compact" : "small";
		}
		normalizeUnifiedIconConfig(normalizedConfig as WidgetConfig);
		const quickLinkFields: Array<[keyof WidgetConfig, string]> = [
			["introHelpOptionOneUrl", "Invalid quick option 1 URL"],
			["introHelpOptionTwoUrl", "Invalid quick option 2 URL"],
		];
		quickLinkFields.forEach(([key, message]) => {
			const normalizedUrl = normalizeOptionalHttpUrl((normalizedConfig as WidgetConfig)[key], message);
			if (normalizedUrl !== undefined) {
				(normalizedConfig as WidgetConfig)[key] = normalizedUrl;
			}
		});
	}
	const payload: UpdateWidgetRequest = {
		widgetName: normalizedWidgetName,
		isActive: request.isActive,
		widgetConfig: normalizedConfig,
		...(normalizedAllowedDomains !== undefined
			? {
					allowedDomains: normalizedAllowedDomains,
				}
			: {}),
	};
	const response = await frontendAxios.put<WidgetResponse>("/widget/update", payload);

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to update widget"));
	}

	if (!response.data?.data) {
		throw new Error("Invalid response from server");
	}

	return response.data.data;
}

/**
 * Regenerates widget key (creates new key, keeps config)
 */
async function regenerateWidget(): Promise<WidgetData> {
	const response = await frontendAxios.post<WidgetResponse>("/widget/regenerate");

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to regenerate widget"));
	}

	if (!response.data?.data) {
		throw new Error("Invalid response from server");
	}

	return response.data.data;
}

/**
 * Deletes widget key
 */
async function deleteWidget(): Promise<void> {
	const response = await frontendAxios.delete<WidgetResponse>("/widget/delete");

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to delete widget"));
	}
}

/**
 * Fetches widget analytics
 */
async function getWidgetAnalytics(limit = 100): Promise<WidgetAnalytics> {
	const response = await frontendAxios.get<AnalyticsResponse>(`/widget/analytics?limit=${limit}`);

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to fetch analytics"));
	}

	return (
		response.data?.data || {
			totalViews: 0,
			totalMessages: 0,
			uniqueVisitors: 0,
			events: [],
		}
	);
}

async function uploadWidgetIcon(file: File): Promise<WidgetIconUploadData> {
	const formData = new FormData();
	formData.append("icon", file);

	const response = await frontendAxios.post<WidgetIconUploadResponse>("/widget/icon/upload", formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

	if (response.status !== 200 || !response.data?.data) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to upload widget icon"));
	}

	return response.data.data;
}

async function getWidgetFavicon(url: string): Promise<WidgetFaviconData | null> {
	const normalizedUrl = normalizeHttpUrl(url);
	if (!isValidHttpUrl(normalizedUrl)) {
		throw new Error("Invalid website URL");
	}

	const response = await frontendAxios.get<WidgetFaviconResponse>("/widget/favicon", {
		params: { url: normalizedUrl },
	});

	if (response.status !== 200) {
		throw new Error(getWidgetApiErrorMessage(response.status, response.data, "Failed to resolve widget favicon"));
	}

	return response.data?.data || null;
}

// ============================================
// React Query Hooks
// ============================================

/**
 * Hook for creating a widget
 */
export function useCreateWidget() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (request: CreateWidgetRequest) => createWidget(request),
		onSuccess: (data) => {
			// Update the widget query cache
			queryClient.setQueryData(["widget"], data);
		},
		onError: (error: Error) => {
			console.error("Create widget error:", error);
		},
	});
}

/**
 * Hook for fetching widget data
 */
export function useWidget() {
	return useQuery({
		queryKey: ["widget"],
		queryFn: getWidget,
		staleTime: 5 * 60 * 1000, // 5 minutes
		refetchOnWindowFocus: false,
	});
}

/**
 * Hook for updating widget configuration
 */
export function useUpdateWidget() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (request: UpdateWidgetRequest) => updateWidget(request),
		onSuccess: (data) => {
			// Update the widget query cache
			queryClient.setQueryData(["widget"], data);
		},
		onError: (error: Error) => {
			console.error("Update widget error:", error);
		},
	});
}

/**
 * Hook for regenerating widget key
 */
export function useRegenerateWidget() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: regenerateWidget,
		onSuccess: (data) => {
			// Update the widget query cache
			queryClient.setQueryData(["widget"], data);
		},
		onError: (error: Error) => {
			console.error("Regenerate widget error:", error);
		},
	});
}

/**
 * Hook for deleting widget
 */
export function useDeleteWidget() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteWidget,
		onSuccess: () => {
			// Clear the widget query cache
			queryClient.setQueryData(["widget"], null);
		},
		onError: (error: Error) => {
			console.error("Delete widget error:", error);
		},
	});
}

/**
 * Hook for fetching widget analytics
 */
export function useWidgetAnalytics(limit = 100) {
	return useQuery({
		queryKey: ["widget-analytics", limit],
		queryFn: () => getWidgetAnalytics(limit),
		staleTime: 2 * 60 * 1000, // 2 minutes
		refetchOnWindowFocus: false,
		enabled: true, // Only fetch when needed
	});
}

export function useUploadWidgetIcon() {
	return useMutation({
		mutationFn: (file: File) => uploadWidgetIcon(file),
		onError: (error: Error) => {
			console.error("Upload widget icon error:", error);
		},
	});
}

export function useWidgetFavicon(url?: string | null, enabled: boolean = true) {
	return useQuery({
		queryKey: ["widget-favicon", url ?? ""],
		queryFn: () => getWidgetFavicon(url || ""),
		enabled: Boolean(enabled && url),
		staleTime: 10 * 60 * 1000,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		retry: false,
	});
}
