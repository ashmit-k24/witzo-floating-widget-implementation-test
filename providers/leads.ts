import { frontendAxios } from "@/config/axios";
import { PlanType } from "@/common/types/plan.types";
import { sanitizeString } from "@/lib/inputSecurity";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export interface Lead {
	id: string;
	user_id: string;
	widget_key_id: number | null;
	session_id: string;
	name: string | null;
	email: string | null;
	phone: string | null;
	country: string | null;
	company: string | null;
	chat_summary: string | null;
	status: "new" | "contacted" | "qualified" | "converted";
	source_url: string | null;
	ip_address: string | null;
	message_count: number;
	created_at: string;
	updated_at: string;
}

export interface LeadsResponse {
	leads: Lead[];
	meta: {
		total: number;
		page: number;
		limit: number | null;
		totalPages: number;
		planLeadLimit?: number | null;
		planType?: PlanType;
	};
}

export interface LeadListParams {
	page?: number;
	limit?: number;
	status?: string;
	search?: string;
}

async function fetchLeads(params: LeadListParams): Promise<LeadsResponse> {
	const query = new URLSearchParams();
	if (params.page) query.set("page", String(params.page));
	if (params.limit) query.set("limit", String(params.limit));
	if (params.status && params.status !== "all") query.set("status", params.status);
	if (params.search) query.set("search", params.search);

	const response = await frontendAxios.get(`/auth/leads?${query.toString()}`);
	return {
		leads: response.data?.data || [],
		meta: response.data?.meta || { total: 0, page: 1, limit: 20, totalPages: 0, planLeadLimit: 20, planType: "free" },
	};
}

async function fetchLead(id: string): Promise<Lead> {
	const response = await frontendAxios.get(`/auth/leads/${id}`);
	return response.data?.data;
}

async function updateLeadStatus(params: { id: string; status: string }): Promise<Lead> {
	const id = sanitizeString(params.id);
	const status = sanitizeString(params.status).toLowerCase();
	if (!/^[0-9a-f-]{36}$/i.test(id)) {
		throw new Error("Invalid lead id");
	}
	if (!["new", "contacted", "qualified", "converted"].includes(status)) {
		throw new Error("Invalid lead status");
	}
	const response = await frontendAxios.patch(`/auth/leads/${id}/status`, {
		status,
	});
	return response.data?.data;
}

async function deleteLead(id: string): Promise<void> {
	const sanitizedId = sanitizeString(id);
	if (!/^[0-9a-f-]{36}$/i.test(sanitizedId)) {
		throw new Error("Invalid lead id");
	}
	await frontendAxios.delete(`/auth/leads/${sanitizedId}`);
}

export function useLeads(params: LeadListParams = {}) {
	return useQuery({
		queryKey: ["leads", params],
		queryFn: () => fetchLeads(params),
	});
}

export function useLead(id: string, enabled = true) {
	return useQuery({
		queryKey: ["lead", id],
		queryFn: () => fetchLead(id),
		enabled,
	});
}

export function useUpdateLeadStatus() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: updateLeadStatus,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["leads"] });
		},
	});
}

export function useDeleteLead() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: deleteLead,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["leads"] });
		},
	});
}
