import { frontendAxios, scraperAxios } from "@/config/axios";
import { splitSupportedDocumentFiles, UNSUPPORTED_DOCUMENT_TYPE_MESSAGE } from "@/lib/documentUpload";
import { isValidHttpUrl, normalizeHttpUrl } from "@/lib/inputSecurity";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ScrapeWebsiteRequest {
	url: string;
}

const SCRAPER_DEFAULT_MAX_DEPTH = 3;
const SCRAPER_MAX_PAGES = 300;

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

export interface ScrapeJob {
	jobId: string;
	url: string;
	mode?: "scrape" | "retrain";
	status?: "pending" | "in_progress" | "completed" | "failed";
	progress?: {
		totalPages?: number;
		scrapedPages?: number;
		storedPages?: number;
	};
	startedAt?: string;
	completedAt?: string;
	currentUrl?: string;
	error?: string;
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
	data: { error?: string; message?: string; errors?: string[] } | undefined,
	fallbackMessage: string,
): string => {
	if (status === 429) {
		return fallbackMessage;
	}

	return getValidationMessage(data) || data?.error || data?.message || fallbackMessage;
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
		maxPages: SCRAPER_MAX_PAGES,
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
		scrapeJob: response.data?.data?.scrapeJob || null,
		summary: response.data?.data?.summary,
		scraperUsage: response.data?.data?.scraperUsage,
		documentUsage: response.data?.data?.documentUsage,
	};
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

	if (response.status !== 200) {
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

	if (response.status !== 200) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to delete page"));
	}

	return response.data;
}

/**
 * Deletes all scraped sources for the user
 */
async function deleteAllSources(): Promise<DeleteResponse> {
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete-all");

	if (response.status !== 200) {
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
		maxPages: SCRAPER_MAX_PAGES,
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
	});

	if (response.status !== 200) {
		throw new Error(getWebScraperApiErrorMessage(response.status, response.data, "Failed to upload documents"));
	}

	return response.data;
}

export function useScrapeWebsite() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (request: ScrapeWebsiteRequest) => scrapeWebsite(request.url),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Scraping error:", error);
		},
	});
}

export function useFetchSources() {
	return useQuery({
		queryKey: ["sources"],
		queryFn: fetchSources,
		retry: false,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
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
			queryClient.setQueryData(["sources"], {
				websites: [],
				documents: [],
				summary: {
					totalWebsites: 0,
					totalPages: 0,
					totalChunks: 0,
					totalDocuments: 0,
				},
			});
		},
		onError: (error: Error) => {
			console.error("Delete all sources error:", error);
		},
	});
}

export function useRetrainWebsite() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (url: string) => retrainWebsite(url),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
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
