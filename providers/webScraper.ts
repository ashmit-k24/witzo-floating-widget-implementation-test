import { frontendAxios, scraperAxios } from "@/config/axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ScrapeWebsiteRequest {
	url: string;
}

interface ScrapeWebsiteResponse {
	success: boolean;
	message?: string;
	data?: any;
	error?: string;
}

interface Source {
	url: string;
	title?: string;
	createdAt?: string;
	[key: string]: any;
}

interface SourcesResponse {
	success: boolean;
	sources?: Source[];
	data?: Source[];
	message?: string;
	error?: string;
}

interface DeleteSourceRequest {
	url: string;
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
	error?: string;
}

/**
 * Scrapes a website using the backend scraper API
 * @param url - The URL to scrape
 * @returns Promise with the scraped data
 */
async function scrapeWebsite(url: string): Promise<ScrapeWebsiteResponse> {
	const response = await scraperAxios.post<ScrapeWebsiteResponse>("/scraper/scrape", {
		url,
	});

	if (response.status !== 200) {
		throw new Error(response.data?.error || response.data?.message || "Failed to scrape website");
	}

	return response.data;
}

/**
 * Fetches all scraped sources
 * @returns Promise with the list of sources
 */
async function fetchSources(): Promise<Source[]> {
	try {
		const response = await frontendAxios.get<any>("/scraper/sources");

		console.log("[fetchSources] Response status:", response.status);
		console.log("[fetchSources] Response data:", response.data);

		if (response.status !== 200) {
			throw new Error(response.data?.error || response.data?.message || "Failed to fetch sources");
		}

		// Parse the response based on the actual backend format
		// Backend returns: { success, message, data: { documents: [], websites: [], summary: {} } }
		const websites = response.data?.data?.websites || [];
		const documents = response.data?.data?.documents || [];

		console.log("[fetchSources] Websites:", websites);
		console.log("[fetchSources] Documents:", documents);

		// Combine websites and documents into a single sources array
		// Add a type field to distinguish between them
		const websiteSources = websites.map((site: any) => ({
			...site,
			type: "website",
		}));

		const documentSources = documents.map((doc: any) => {
			const filename = doc.filename || (typeof doc.url === "string" ? doc.url.replace("document://", "") : "Document");
			return {
				...doc,
				type: "document",
				title: doc.title || filename,
			};
		});

		const allSources = [...websiteSources, ...documentSources];

		console.log("[fetchSources] Total sources:", allSources.length);
		console.log("[fetchSources] All sources:", allSources);

		return allSources;
	} catch (error) {
		console.error("[fetchSources] Error:", error);
		return [];
	}
}

/**
 * Deletes a specific source by URL
 * @param url - The URL of the source to delete
 * @returns Promise with the delete response
 */
async function deleteSource(url: string): Promise<DeleteResponse> {
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete", {
		data: { url },
	});

	if (response.status !== 200) {
		throw new Error(response.data?.error || response.data?.message || "Failed to delete source");
	}

	return response.data;
}

/**
 * Deletes all scraped sources
 * @returns Promise with the delete response
 */
async function deleteAllSources(): Promise<DeleteResponse> {
	const response = await frontendAxios.delete<DeleteResponse>("/scraper/delete-all");

	if (response.status !== 200) {
		throw new Error(response.data?.error || response.data?.message || "Failed to delete all sources");
	}

	return response.data;
}

/**
 * Fetches scraping progress
 * @returns Promise with the progress data
 */
async function fetchScraperProgress(): Promise<{ isScraping: boolean; jobs: any[] }> {
	try {
		const response = await frontendAxios.get<any>("/auth/scraper/progress");
		if (response.status === 200 && response.data.success) {
			return response.data.data;
		}
		return { isScraping: false, jobs: [] };
	} catch (error) {
		console.error("Error fetching scraper progress:", error);
		return { isScraping: false, jobs: [] };
	}
}

/**
 * Uploads multiple documents
 * @param files - Array of files to upload
 * @returns Promise with the upload response
 */
async function uploadDocuments(files: File[]): Promise<UploadDocumentsResponse> {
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
		throw new Error(response.data?.error || response.data?.message || "Failed to upload documents");
	}

	return response.data;
}

/**
 * Custom hook for scraping websites using TanStack Query
 * @returns Mutation object with scraping functionality
 */
export function useScrapeWebsite() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (request: ScrapeWebsiteRequest) => scrapeWebsite(request.url),
		onSuccess: () => {
			// Invalidate sources query to refresh the list
			queryClient.invalidateQueries({ queryKey: ["sources"] });
			// Immediately check progress to update UI state
			queryClient.invalidateQueries({ queryKey: ["scraper-progress"] });
		},
		onError: (error: Error) => {
			console.error("Scraping error:", error);
		},
	});
}

/**
 * Custom hook for fetching scraped sources
 * @returns Query object with sources data
 */
export function useFetchSources() {
	return useQuery({
		queryKey: ["sources"],
		queryFn: fetchSources,
	});
}

/**
 * Custom hook for deleting a source
 * @returns Mutation object with delete functionality
 */
export function useDeleteSource() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (request: DeleteSourceRequest) => deleteSource(request.url),
		onSuccess: () => {
			// Invalidate sources query to refresh the list
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Delete source error:", error);
		},
	});
}

/**
 * Custom hook for deleting all sources
 * @returns Mutation object with delete all functionality
 */
export function useDeleteAllSources() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteAllSources,
		onSuccess: () => {
			// Invalidate sources query to refresh the list
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Delete all sources error:", error);
		},
	});
}

/**
 * Custom hook for uploading multiple documents
 * @returns Mutation object with upload functionality
 */
export function useUploadDocuments() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (files: File[]) => uploadDocuments(files),
		onSuccess: () => {
			// Invalidate sources query to refresh the list
			queryClient.invalidateQueries({ queryKey: ["sources"] });
		},
		onError: (error: Error) => {
			console.error("Upload documents error:", error);
		},
	});
}

/**
 * Custom hook for fetching scraper progress
 * @returns Query object with progress data
 */
export function useScraperProgress() {
	return useQuery({
		queryKey: ["scraper-progress"],
		queryFn: fetchScraperProgress,
		refetchInterval: (query) => {
			// Poll every 2 seconds if scraping is active, otherwise stop polling
			const data = query.state.data;
			return data?.isScraping ? 2000 : false;
		},
		refetchOnWindowFocus: true,
	});
}
