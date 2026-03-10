"use client";

export type ScrapePhase = "idle" | "starting" | "crawling" | "indexing" | "finalizing";
export interface ScrapeStatusSnapshot {
	phase: ScrapePhase;
	progress: number;
	isScraping: boolean;
	isTrainingDone: boolean;
}

export interface ScrapeJobProgressSnapshot {
	status?: "pending" | "in_progress" | "completed" | "failed";
	progress?: {
		totalPages?: number;
		scrapedPages?: number;
		storedPages?: number;
	};
}

export const SCRAPE_PHASE_SEQUENCE: ScrapePhase[] = ["starting", "crawling", "indexing", "finalizing"];

export function getScrapePhaseLabel(phase: ScrapePhase) {
	if (phase === "starting") return "Starting scraper...";
	if (phase === "crawling") return "Crawling website pages...";
	if (phase === "indexing") return "Training and indexing content...";
	if (phase === "finalizing") return "Finalizing...";
	return "Idle";
}

export function deriveScrapeProgress(job: ScrapeJobProgressSnapshot): {
	phase: ScrapePhase;
	progress: number;
} {
	if (job.status === "completed") {
		return {
			phase: "finalizing",
			progress: 100,
		};
	}

	const totalPages = Math.max(job.progress?.totalPages ?? 0, 1);
	const scrapedPages = Math.max(job.progress?.scrapedPages ?? 0, 0);
	const storedPages = Math.max(job.progress?.storedPages ?? 0, 0);
	const completedPages = Math.max(scrapedPages, storedPages);

	if (storedPages > 0) {
		const indexingRatio = Math.min(1, storedPages / Math.max(completedPages, 1));
		return {
			phase: "indexing",
			progress: Math.max(56, Math.min(96, Math.round(56 + indexingRatio * 34))),
		};
	}

	if (scrapedPages > 0) {
		const crawlingRatio = Math.min(1, scrapedPages / totalPages);
		const pageBump = Math.min(scrapedPages * 8, 24);
		return {
			phase: "crawling",
			progress: Math.max(18, Math.min(72, Math.round(18 + crawlingRatio * 30 + pageBump))),
		};
	}

	return {
		phase: job.status === "failed" ? "idle" : "starting",
		progress: 6,
	};
}
