"use client";

export type ScrapePhase = "idle" | "starting" | "crawling" | "indexing" | "finalizing";
export interface ScrapeStatusSnapshot {
	phase: ScrapePhase;
	progress: number;
	isScraping: boolean;
	isTrainingDone: boolean;
}

export const SCRAPE_PHASE_SEQUENCE: ScrapePhase[] = ["starting", "crawling", "indexing", "finalizing"];

export function getScrapePhaseLabel(phase: ScrapePhase) {
	if (phase === "starting") return "Starting scraper...";
	if (phase === "crawling") return "Crawling website pages...";
	if (phase === "indexing") return "Training and indexing content...";
	if (phase === "finalizing") return "Finalizing...";
	return "Idle";
}
