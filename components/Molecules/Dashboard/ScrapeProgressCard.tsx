"use client";

import { ScrapeProgress } from "@/providers/webScraper";
import { Loader2 } from "lucide-react";

function getPageProgressCopy(progress: ScrapeProgress): string | null {
	const totalPages = progress.pageProgress?.totalPages ?? 0;
	const scrapedPages = progress.pageProgress?.scrapedPages ?? 0;
	const storedPages = progress.pageProgress?.storedPages ?? 0;

	if (totalPages > 0) {
		return `${Math.min(scrapedPages, totalPages)} of ${totalPages} pages processed`;
	}

	if (storedPages > 0) {
		return `${storedPages} pages stored`;
	}

	return null;
}

function getStageCopy(progress: ScrapeProgress): {
	title: string;
	description: string;
	showPageProgress: boolean;
} {
	switch (progress.stage) {
		case "queued":
			return {
				title: "Starting training",
				description: "We are preparing your website for scraping and training.",
				showPageProgress: false,
			};
		case "scraping_pages":
			return {
				title: "Scraping pages in progress",
				description: "We are reading and collecting your website content.",
				showPageProgress: true,
			};
		case "pinecone_upsert_started":
		case "pinecone_embeddings_prepared":
			return {
				title: "Training started",
				description: "We are training your agent and indexing the scraped content.",
				showPageProgress: false,
			};
		case "pinecone_stale_chunk_cleanup_completed":
		case "pinecone_upsert_completed":
		case "scraper_primary_pinecone_upsert_completed":
		case "hype_generation_started":
			return {
				title: "Finalizing",
				description: "We are finishing the training and preparing everything for use.",
				showPageProgress: false,
			};
		case "completed":
			return {
				title: "Training completed",
				description: "Your training data is ready.",
				showPageProgress: false,
			};
		default:
			return {
				title: "Training in progress",
				description: progress.stageLabel,
				showPageProgress: false,
			};
	}
}

export default function ScrapeProgressCard({
	progress,
	title = "Scraping pages in progress",
	url,
	className = "",
}: {
	progress: ScrapeProgress;
	title?: string;
	url?: string | null;
	className?: string;
}) {
	const percent = Math.max(1, Math.min(100, Math.round(progress.percent || 0)));
	const pageProgressCopy = getPageProgressCopy(progress);
	const stageCopy = getStageCopy(progress);
	const resolvedTitle = title === "Scraping pages in progress" ? stageCopy.title : title;

	return (
		<div
			className={`rounded-[10px] border border-[#FB9C87]/30 bg-[#FB9C87]/8 p-4 dark:border-[#FB9C87]/40 dark:bg-[#1A0F0B] ${className}`}
		>
			<div className="flex items-start gap-3">
				<Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-[#FB9C87]" />
				<div className="min-w-0 flex-1">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<p className="mb-0 text-sm font-medium dark:text-white">{resolvedTitle}</p>
						<span className="text-sm font-semibold text-[#FB9C87]">{percent}%</span>
					</div>

					{url ? <p className="mt-1 mb-0 truncate text-xs dark:text-white/65">{url}</p> : null}

					<p className="mt-2 mb-0 text-xs dark:text-white/70">{stageCopy.description}</p>

					<div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#FB9C87]/15 dark:bg-white/10">
						<div
							className="h-full rounded-full bg-linear-to-r from-[#7B09F8] via-[#BD23A1] to-[#F3464B] transition-all duration-500 ease-out"
							style={{ width: `${percent}%` }}
						/>
					</div>

					{stageCopy.showPageProgress && pageProgressCopy ? (
						<p className="mt-2 mb-0 text-xs dark:text-white/65">{pageProgressCopy}</p>
					) : null}
				</div>
			</div>
		</div>
	);
}
