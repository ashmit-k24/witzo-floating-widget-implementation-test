import { frontendAxios } from "@/config/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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
	[key: string]: any;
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
	events: any[];
}

interface AnalyticsResponse {
	success: boolean;
	data?: WidgetAnalytics;
	error?: string;
}

// ============================================
// API Functions
// ============================================

/**
 * Creates a new widget key
 */
async function createWidget(request: CreateWidgetRequest): Promise<WidgetData> {
	const response = await frontendAxios.post<WidgetResponse>("/widget/create", request);

	if (response.status !== 201) {
		throw new Error(response.data?.error || response.data?.message || "Failed to create widget");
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
		throw new Error(response.data?.error || response.data?.message || "Failed to fetch widget");
	}

	return response.data?.data || null;
}

/**
 * Updates widget configuration
 */
async function updateWidget(request: UpdateWidgetRequest): Promise<WidgetData> {
	const response = await frontendAxios.put<WidgetResponse>("/widget/update", request);

	if (response.status !== 200) {
		throw new Error(response.data?.error || response.data?.message || "Failed to update widget");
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
		throw new Error(response.data?.error || response.data?.message || "Failed to regenerate widget");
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
		throw new Error(response.data?.error || response.data?.message || "Failed to delete widget");
	}
}

/**
 * Fetches widget analytics
 */
async function getWidgetAnalytics(limit = 100): Promise<WidgetAnalytics> {
	const response = await frontendAxios.get<AnalyticsResponse>(`/widget/analytics?limit=${limit}`);

	if (response.status !== 200) {
		throw new Error(response.data?.error || "Failed to fetch analytics");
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
