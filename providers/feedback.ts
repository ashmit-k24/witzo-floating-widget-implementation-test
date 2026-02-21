import { frontendAxios } from "@/config/axios";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type FeedbackType = "feedback" | "suggestion";

export interface FeedbackEntry {
	id: string;
	user_id: string;
	type: FeedbackType;
	title: string | null;
	message: string;
	page_path: string | null;
	user_agent: string | null;
	created_at: string;
}

export interface CreateFeedbackPayload {
	type: FeedbackType;
	title?: string;
	message: string;
	pagePath?: string;
}

async function fetchFeedback(limit = 50): Promise<FeedbackEntry[]> {
	const response = await frontendAxios.get(`/auth/feedback?limit=${limit}`);
	return response.data?.data || [];
}

async function createFeedback(payload: CreateFeedbackPayload): Promise<FeedbackEntry> {
	const type = sanitizeString(payload.type).toLowerCase().trim();
	const title = sanitizeString(payload.title || "");
	const message = sanitizeString(payload.message);
	const pagePath = sanitizeString(payload.pagePath || "");

	if (type !== "feedback" && type !== "suggestion") {
		throw new Error("Invalid feedback type");
	}

	if (message.length < 10 || message.length > 5000) {
		throw new Error("Message must be between 10 and 5000 characters");
	}

	const response = await frontendAxios.post("/auth/feedback", {
		type,
		title: title || undefined,
		message,
		pagePath: pagePath || undefined,
	});
	return response.data?.data;
}

export function useFeedbackList(limit = 50) {
	return useQuery({
		queryKey: ["feedback", limit],
		queryFn: () => fetchFeedback(limit),
	});
}

export function useCreateFeedback() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createFeedback,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: ["feedback"],
			});
		},
	});
}
