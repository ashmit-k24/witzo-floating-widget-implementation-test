export interface SessionScrapeJob {
	jobId: string;
	url: string;
	mode?: "scrape" | "retrain" | "delete_source" | "delete_page" | "delete_all";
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

let sourceRefreshLocked = false;
let activeScrapeSessionJob: SessionScrapeJob | null = null;
const PENDING_SCRAPE_URL_STORAGE_KEY = "witzo_pending_scrape_url";

export const lockSourcesRefreshForSession = (job: SessionScrapeJob | null) => {
	sourceRefreshLocked = true;
	activeScrapeSessionJob = job;
};

export const clearSourcesRefreshSessionLock = () => {
	sourceRefreshLocked = false;
	activeScrapeSessionJob = null;
};

export const clearPersistedPendingScrapeUrl = () => {
	setPersistedPendingScrapeUrl(null);
};

export const isSourcesRefreshLockedForSession = () => sourceRefreshLocked;

export const getActiveScrapeSessionJob = () => activeScrapeSessionJob;

const canUseSessionStorage = () => typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";

export const setPersistedPendingScrapeUrl = (url: string | null) => {
	if (!canUseSessionStorage()) {
		return;
	}

	if (url) {
		window.sessionStorage.setItem(PENDING_SCRAPE_URL_STORAGE_KEY, url);
		return;
	}

	window.sessionStorage.removeItem(PENDING_SCRAPE_URL_STORAGE_KEY);
};

export const getPersistedPendingScrapeUrl = () => {
	if (!canUseSessionStorage()) {
		return null;
	}

	return window.sessionStorage.getItem(PENDING_SCRAPE_URL_STORAGE_KEY) || null;
};
