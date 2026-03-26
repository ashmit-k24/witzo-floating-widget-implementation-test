import { frontendAxios, scraperAxios } from "@/config/axios";
import { splitSupportedDocumentFiles, UNSUPPORTED_DOCUMENT_TYPE_MESSAGE } from "@/lib/documentUpload";
import { isValidHttpUrl, normalizeHttpUrl } from "@/lib/inputSecurity";
import {
	clearSourcesRefreshSessionLock,
	isSourcesRefreshLockedForSession,
	lockSourcesRefreshForSession,
	SessionScrapeJob,
} from "@/lib/scrapeSessionState";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ScrapeWebsiteRequest {
	url: string;
}

const SCRAPER_DEFAULT_MAX_DEPTH = 3;

function getValidationMessage(responseData: any): string | null {
	const errors = responseData?.errors;
	if (Array.isArray(errors) && errors.length > 0) {
		return errors[0];
	}
	return null;
}

interface ScrapeWebsiteResponse {
	success: boolean;
	message?: string;
	data?: {
		job?: ScrapeJob;
		[key: string]: any;
	};
	error?: string;
}

export interface ScrapeJob extends SessionScrapeJob {
	mode?: "scrape" | "retrain" | "delete_source" | "delete_page" | "delete_all";
}

export interface ScrapeProgressMilestone {
	key:
		| "queued"
		| "scraping_pages"
		| "pinecone_upsert_started"
		| "pinecone_embeddings_prepared"
		| "pinecone_stale_chunk_cleanup_completed"
		| "pinecone_upsert_completed"
		| "scraper_primary_pinecone_upsert_completed"
		| "hype_generation_started";
	label: string;
	percent: number;
	completed: boolean;
	completedAt?: string;
}

export interface ScrapeProgress {
	jobId: string;
	mode?: ScrapeJob["mode"];
	url: string;
	currentUrl?: string;
	status: "pending" | "in_progress" | "completed" | "failed";
	percent: number;
	stage: string;
	stageLabel: string;
	pageProgress: {
		totalPages: number;
		scrapedPages: number;
		storedPages: number;
	};
	milestones: ScrapeProgressMilestone[];
	startedAt: string;
	completedAt?: string;
	error?: string;
}

function withFallbackJobMode(job: ScrapeJob | null | undefined, fallbackMode: ScrapeJob["mode"]): ScrapeJob | null {
	if (!job) {
		return null;
	}

	return {
		...job,
		mode: job.mode ?? fallbackMode,
	};
}

function createPendingScrapeJob(url: string, mode: ScrapeJob["mode"]): ScrapeJob {
	return {
		jobId: "session-pending",
		url: normalizeHttpUrl(url),
		mode,
		status: "in_progress",
		progress: {
			totalPages: 0,
			scrapedPages: 0,
			storedPages: 0,
		},
		startedAt: new Date().toISOString(),
	};
}

export interface Page {
	url: string;
	title: string;
	chunks: number;
	scrapedAt: string;
}

export interface Website {
	rootUrl: string;
	title: string;
	totalChunks: number;
	scrapedAt: string;
	pages: Page[];
}

export interface DocumentSource {
	url: string;
	title: string;
	chunks: number;
	scrapedAt: string;
	filename?: string;
}

export interface SourcesData {
	websites: Website[];
	documents: DocumentSource[];
	scrapeJob?: ScrapeJob | null;
	summary?: {
		totalWebsites: number;
		totalPages: number;
		totalChunks: number;
		totalDocuments: number;
	};
	scraperUsage?: {
		planType: string;
		pagesUsed: number;
		pagesLimit: number | null;
		pagesRemaining: number | null;
		isAtLimit: boolean;
	};
	documentUsage?: {
		planType: string;
		documentsUsed: number;
		documentsLimit: number | null;
		documentsRemaining: number | null;
		isAtLimit: boolean;
	};
}

interface DeleteResponse {
	success: boolean;
	message?: string;
	data?: {
		job?: ScrapeJob;
	};
	error?: string;
}

interface UploadDocumentsResponse {
	success: boolean;
	message?: string;
	uploadedFiles?: string[];
	data?: {
		totalFiles?: number;
		successCount?: number;
		failedCount?: number;
		upgradeUrl?: string;
		upgradeMessage?: string;
		results?: Array<{
			filename: string;
			success: boolean;
			error?: string;
			limitExceeded?: boolean;
			upgradeRequired?: boolean;
		}>;
		documentUsage?: {
			planType: string;
			documentsUsed: number;
			documentsLimit: number | null;
			documentsRemaining: number | null;
			isAtLimit: boolean;
		};
	};
	error?: string;
}

const getWebScraperApiErrorMessage = (
	status: number,
	data:
		| {
				error?: string;
				message?: string;
				errors?: string[];
		  }
		| Record<string, unknown>
		| undefined,
	fallbackMessage: string,
): string => {
	if (status === 429) {
		return fallbackMessage;
	}

	const errorMessage = typeof data?.error === "string" ? data.error : undefined;
	const responseMessage = typeof data?.message === "string" ? data.message : undefined;

	return getValidationMessage(data) || errorMessage || responseMessage || fallbackMessage;
};

/**
 * Scrapes a website using the backend scraper API
 */
async function scrapeWebsite(url: string): Promise<ScrapeWebsiteResponse> {
	const normalizedUrl = normalizeHttpUrl(url);
	if (!isValidHttpUrl(normalizedUrl)) {
		throw new Error("Please enter a valid website URL");
	}
	const response = await scraperAxios.post<ScrapeWebsiteResponse>("/scraper/scrape", {
		url: normalizedUrl,
		maxDepth: SCRAPER_DEFAULT_MAX_DEPTH,
	});

	if (response.status !== 200 && response.status !== 202) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to scrape website"));
	}

	return response.data;
}

/**
 * Fetches all scraped sources grouped by website
 */
async function fetchSources(): Promise<SourcesData> {
	const response = await frontendAxios.get<any>("/scraper/sources", {
		params: { _t: Date.now() },
	});

	if (response.status !== 200) {
		const error = new Error(
			getWebScraperApiErrorMessage(response.status, response.data, "Failed to fetch sources"),
		) as Error & {
			status?: number;
		};
		error.status = response.status;
		throw error;
	}

	const websites: Website[] = response.data?.data?.websites || [];
	const documents: DocumentSource[] = (response.data?.data?.documents || []).map((doc: any) => ({
		url: doc.url || "",
		title: doc.title || doc.filename || doc.url?.replace("document://", "") || "Document",
		chunks: doc.chunks || 0,
		scrapedAt: doc.scrapedAt || doc.uploadedAt || "",
		filename: doc.filename,
	}));

	return {
		websites,
		documents,
		scrapeJob: withFallbackJobMode(response.data?.data?.scrapeJob || null, "scrape"),
		summary: response.data?.data?.summary,
		scraperUsage: response.data?.data?.scraperUsage,
		documentUsage: response.data?.data?.documentUsage,
	};
}

async function fetchLatestScrapeProgress(): Promise<ScrapeProgress | null> {
	const response = await frontendAxios.get<{ success: boolean; data?: ScrapeProgress | null }>("/scraper/progress", {
		params: { _t: Date.now() },
	});

	if (response.status !== 200) {
		const error = new Error(
			getWebScraperApiErrorMessage(response.status, response.data, "Failed to fetch scrape progress"),
		) as Error & {
			status?: number;
		};
		error.status = response.status;
		throw error;
	}

	return response.data?.data || null;
}

async function fetchScrapeProgress(jobId: string): Promise<ScrapeProgress | null> {
	const response = await frontendAxios.get<{ success: boolean; data?: ScrapeProgress | null }>(
		`/scraper/progress/${encodeURIComponent(jobId)}`,
		{
			params: { _t: Date.now() },
		},
	);

	if (response.status !== 200) {
		const error = new Error(
			getWebScraperApiErrorMessage(response.status, response.data, "Failed to fetch scrape progress"),
		) as Error & {
			status?: number;
		};
		error.status = response.status;
		throw error;
	}

	return response.data?.data || null;
}

/**
 * Deletes all pages for a specific website (domain-wide delete)
 */
async function deleteSource(url: string): Promise<DeleteResponse> {
	const normalizedUrl = url.startsWith("document://") ? url : normalizeHttpUrl(url);
	if (!url.startsWith("document://") && !isValidHttpUrl(normalizedUrl)) {
		throw new Error("Invalid URL for delete source");
	}
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete", {
		data: { url: normalizedUrl },
	});

	if (response.status !== 200 && response.status !== 202) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to delete source"));
	}

	return response.data;
}

/**
 * Deletes a single page by exact URL match
 */
async function deletePage(url: string): Promise<DeleteResponse> {
	const normalizedUrl = normalizeHttpUrl(url);
	if (!isValidHttpUrl(normalizedUrl)) {
		throw new Error("Invalid URL for delete page");
	}
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete-page", {
		data: { url: normalizedUrl },
	});

	if (response.status !== 200 && response.status !== 202) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to delete page"));
	}

	return response.data;
}

/**
 * Deletes all scraped sources for the user
 */
async function deleteAllSources(): Promise<DeleteResponse> {
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete-all");

	if (response.status !== 200 && response.status !== 202) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to delete all sources"));
	}

	return response.data;
}

/**
 * Re-scrapes a website (deletes existing data then re-scrapes from scratch)
 */
async function retrainWebsite(url: string): Promise<ScrapeWebsiteResponse> {
	const normalizedUrl = normalizeHttpUrl(url);
	if (!isValidHttpUrl(normalizedUrl)) {
		throw new Error("Please enter a valid website URL");
	}
	const response = await scraperAxios.post<ScrapeWebsiteResponse>("/scraper/retrain", {
		url: normalizedUrl,
		maxDepth: SCRAPER_DEFAULT_MAX_DEPTH,
	});

	if (response.status !== 200 && response.status !== 202) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to retrain website"));
	}

	return response.data;
}

/**
 * Uploads multiple documents
 */
async function uploadDocuments(files: File[]): Promise<UploadDocumentsResponse> {
	const { invalidFiles } = splitSupportedDocumentFiles(files);
	if (invalidFiles.length > 0) {
		throw new Error(UNSUPPORTED_DOCUMENT_TYPE_MESSAGE);
	}

	const formData = new FormData();
	files.forEach((file) => {
		formData.append("documents", file);
	});

	const response = await frontendAxios.post<UploadDocumentsResponse>("/documents/upload-multiple", formData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
		timeout: 5 * 60 * 1000,
	});

	if (response.status !== 200) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to upload documents"));
	}

	return response.data;
}

export function useScrapeWebsite() {
	return useMutation({
		mutationFn: (request: ScrapeWebsiteRequest) => scrapeWebsite(request.url),
		onMutate: async (request) => {
			lockSourcesRefreshForSession(createPendingScrapeJob(request.url, "scrape"));
		},
		onSuccess: (response) => {
			lockSourcesRefreshForSession(withFallbackJobMode(response.data?.job ?? null, "scrape"));
		},
		onError: (error: Error) => {
			clearSourcesRefreshSessionLock();
			console.error("Scraping error:", error);
		},
	});
}

export function useFetchSources() {
	return useQuery({
		queryKey: ["sources"],
		queryFn: fetchSources,
		enabled: !isSourcesRefreshLockedForSession(),
		retry: false,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
	});
}

export function useFetchScrapeProgress(jobId?: string | null, enabled: boolean = true) {
	return useQuery({
		queryKey: ["scrapeProgress", jobId ?? "latest"],
		queryFn: () => (jobId ? fetchScrapeProgress(jobId) : fetchLatestScrapeProgress()),
		enabled,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		refetchInterval: (query) => {
			const data = query.state.data as ScrapeProgress | null | undefined;
			if (!enabled) {
				return false;
			}
			if (!data) {
				return 2000;
			}
			return data.status === "pending" || data.status === "in_progress" ? 1500 : false;
		},
	});
}

export function useDeleteSource() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (url: string) => deleteSource(url),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Delete source error:", error);
		},
	});
}

export function useDeletePage() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (url: string) => deletePage(url),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Delete page error:", error);
		},
	});
}

export function useDeleteAllSources() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteAllSources,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Delete all sources error:", error);
		},
	});
}

export function useRetrainWebsite() {
	return useMutation({
		mutationFn: (url: string) => retrainWebsite(url),
		onMutate: async (url) => {
			lockSourcesRefreshForSession(createPendingScrapeJob(url, "retrain"));
		},
		onSuccess: (response) => {
			lockSourcesRefreshForSession(withFallbackJobMode(response.data?.job ?? null, "retrain"));
		},
		onError: (error: Error) => {
			clearSourcesRefreshSessionLock();
			console.error("Retrain website error:", error);
		},
	});
}

export function useUploadDocuments() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (files: File[]) => uploadDocuments(files),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["sources"] });
			await queryClient.refetchQueries({ queryKey: ["sources"], type: "active" });
		},
		onError: (error: Error) => {
			console.error("Upload documents error:", error);
		},
	});
}
