"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { areEquivalentWebsiteRootUrls } from "@/lib/inputSecurity";
import { Globe, Loader2, Trash2 } from "lucide-react";

interface ScrapedPage {
	url: string;
	title?: string;
}

interface ScrapedWebsite {
	rootUrl: string;
	pages?: ScrapedPage[];
}

interface ActiveSyncJob {
	url: string;
	status?: string;
	progress?: {
		totalPages?: number;
		scrapedPages?: number;
		storedPages?: number;
	};
}

interface ScrapedWebsitesSectionProps {
	websites: ScrapedWebsite[];
	isPending: boolean;
	deletingWebsiteUrls: string[];
	deletingPageUrls: string[];
	activeTrainingRootUrl?: string | null;
	activeSyncJob?: ActiveSyncJob | null;
	onDeleteAll: () => void;
	onDeleteWebsite: (websiteUrl: string) => void;
	onDeletePage: (pageUrl: string) => void;
}

export default function ScrapedWebsitesSection({
	websites,
	isPending,
	deletingWebsiteUrls,
	deletingPageUrls,
	activeTrainingRootUrl,
	activeSyncJob,
	onDeleteAll,
	onDeleteWebsite,
	onDeletePage,
}: ScrapedWebsitesSectionProps) {
	if (websites.length === 0) {
		return null;
	}

	return (
		<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-4 mt-5">
			<div className="mb-3 flex items-center justify-between gap-3">
				<div className="flex items-center gap-2">
					<h2 className="text-base dark:text-white">Scraped Websites ({websites.length})</h2>
				</div>
				<Button
					variant="outline"
					size="sm"
					onClick={onDeleteAll}
					disabled={isPending}
					className="text-red-600 bg-white dark:bg-DashboardBlack border-red-200 hover:bg-white"
				>
					<Trash2 className="h-4 w-4 mr-1" />
					Delete All
				</Button>
			</div>

			<Accordion type="multiple" className="space-y-2">
				{websites.map((website) => {
					const isSyncing = areEquivalentWebsiteRootUrls(activeTrainingRootUrl, website.rootUrl);
					const syncProgress = isSyncing ? activeSyncJob?.progress : null;
					const isIndexing = isSyncing && (syncProgress?.storedPages ?? 0) > 0;
					const syncLabel = isIndexing ? "Syncing to knowledge base" : "Scraping pages";

					return (
						<AccordionItem
							key={website.rootUrl}
							value={website.rootUrl}
							className="!mt-0 !rounded-[5px] !bg-transparent border dark:border-[#484848] dark:text-white !px-4 !pb-3 !pt-1 shadow-none! hover:shadow-none!"
						>
							<AccordionTrigger className="!text-base dark:text-white [&_div:nth-child(2)]:shadow-none! [&_div:nth-child(2)]:!bg-transparent [&_svg_path]:!stroke-black dark:[&_svg_path]:!stroke-white">
								<div className="w-full pr-2">
									<div className="flex items-center justify-between gap-3">
										<div className="flex min-w-0 items-center gap-3 flex-wrap">
											<Globe className="h-5 w-5 shrink-0 text-blue-600" strokeWidth={1.5} />
											<span className="truncate text-base font-normal">{website.rootUrl}</span>
											{isSyncing && (
												<span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB9C87]/40 bg-[#FB9C87]/10 px-2.5 py-1 text-xs text-[#FB9C87]">
													<Loader2 className="h-3 w-3 animate-spin" />
													{syncLabel}
													{syncProgress && (syncProgress.scrapedPages ?? 0) > 0 && (
														<span className="opacity-70">
															·{" "}
															{isIndexing
																? `${syncProgress.storedPages ?? 0}/${syncProgress.scrapedPages ?? 0}`
																: `${syncProgress.scrapedPages ?? 0}${syncProgress.totalPages ? `/${syncProgress.totalPages}` : ""}`}{" "}
															pages
														</span>
													)}
												</span>
											)}
										</div>
										<span className="shrink-0 rounded-full bg-white px-2 py-1 text-xs text-gray-600">
											{website.pages?.length || 0} pages
										</span>
									</div>
								</div>
							</AccordionTrigger>
							<AccordionContent>
								<div className="mb-3 flex justify-end">
									<Button
										variant="ghost"
										size="sm"
										onClick={() => onDeleteWebsite(website.rootUrl)}
										disabled={isPending}
										className="text-red-600 hover:bg-red-50"
									>
										{deletingWebsiteUrls.includes(website.rootUrl) ? (
											<Loader2 className="h-4 w-4 animate-spin" />
										) : (
											<Trash2 className="h-4 w-4" />
										)}
										<span className="ml-1">Delete Website</span>
									</Button>
								</div>
								<div className="space-y-2">
									{website.pages?.length ? (
										website.pages.map((page) => (
											<div
												key={page.url}
												className="rounded-[5px] !bg-transparent border dark:border-[#484848] dark:text-white p-3 flex items-start justify-between gap-3"
											>
												<div className="min-w-0">
													<p className="truncate text-[16px] text-VariantBlack dark:text-white">
														{page.title || "Untitled page"}
													</p>
													<p className="!mb-0 truncate text-sm ">{page.url}</p>
												</div>
												<Button
													variant="ghost"
													size="sm"
													onClick={() => onDeletePage(page.url)}
													disabled={isPending}
													className="text-red-600 hover:bg-red-50"
												>
													{deletingPageUrls.includes(page.url) ? (
														<Loader2 className="h-4 w-4 animate-spin" />
													) : (
														<Trash2 className="h-4 w-4" />
													)}
												</Button>
											</div>
										))
									) : (
										<p className="text-sm text-gray-500">No pages found for this website.</p>
									)}
								</div>
							</AccordionContent>
						</AccordionItem>
					);
				})}
			</Accordion>
		</div>
	);
}
