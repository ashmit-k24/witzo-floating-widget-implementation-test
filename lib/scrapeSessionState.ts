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

export const lockSourcesRefreshForSession = (job: SessionScrapeJob | null) => {
	sourceRefreshLocked = true;
	activeScrapeSessionJob = job;
};

export const clearSourcesRefreshSessionLock = () => {
	sourceRefreshLocked = false;
	activeScrapeSessionJob = null;
};

export const isSourcesRefreshLockedForSession = () => sourceRefreshLocked;

export const getActiveScrapeSessionJob = () => activeScrapeSessionJob;
