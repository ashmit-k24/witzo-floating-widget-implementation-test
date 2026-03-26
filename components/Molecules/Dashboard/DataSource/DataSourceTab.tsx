"use client";

import UploadDropzone2 from "@/components/Atoms/UploadDropzone/UploadDropzone2";
import ScrapedWebsitesSection from "@/components/Molecules/Dashboard/DataSource/ScrapedWebsitesSection";
import { deriveScrapeProgress } from "@/components/Molecules/Dashboard/scrapePhase";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { getDocumentPlanLimit, normalizeDocumentPlanType } from "@/lib/documentPlanLimits";
import { isValidHttpUrl, normalizeHttpUrl } from "@/lib/inputSecurity";
import {
	DOCUMENT_UPLOAD_ACCEPT,
	splitSupportedDocumentFiles,
	UNSUPPORTED_DOCUMENT_TYPE_MESSAGE,
} from "@/lib/documentUpload";
import { useAuth } from "@/providers/AuthProvider";
import {
	useDeleteAllSources,
	useDeletePage,
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { FileText, Loader2, Trash2, Upload, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

const MIN_WIZARD_SCRAPE_WAIT_MS = 4000;
const MAX_SCRAPE_POLLING_ATTEMPTS = 300;

export default function DataSourceTab({ onNext, mode = "wizard" }: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const [pendingWebsiteUrl, setPendingWebsiteUrl] = useState<string | null>(null);
	const [hasPendingDocumentTraining, setHasPendingDocumentTraining] = useState(false);
	const [deletingWebsiteUrl, setDeletingWebsiteUrl] = useState<string | null>(null);
	const [deletingPageUrl, setDeletingPageUrl] = useState<string | null>(null);
	const [deletingDocumentUrl, setDeletingDocumentUrl] = useState<string | null>(null);
	const [isDeleteAllModalOpen, setIsDeleteAllModalOpen] = useState(false);
	const [isDeleteAllSyncing, setIsDeleteAllSyncing] = useState(false);
	const [activeScrapeJobId, setActiveScrapeJobId] = useState<string | null>(null);
	const [scrapeStartedAt, setScrapeStartedAt] = useState<number | null>(null);
	const [hasContinueDelayElapsed, setHasContinueDelayElapsed] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Hooks
	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, error: sourcesError, refetch } = useFetchSources();
	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const pollingAttemptsRef = useRef(0);
	const { mutate: deleteSource, mutateAsync: deleteSourceAsync, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deletePage, isPending: isDeletingPage } = useDeletePage();
	const { mutateAsync: deleteAllSourcesAsync, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();
	const latestScrapeJob = sourcesData?.scrapeJob ?? null;
	const jobWebsite =
		latestScrapeJob && latestScrapeJob.url
			? websites.find((w) => normalizeHttpUrl(w.rootUrl) === normalizeHttpUrl(latestScrapeJob.url))
			: null;
	const hasMaterializedPages = Boolean(jobWebsite && (jobWebsite.pages?.length || jobWebsite.totalChunks));
	const activeSyncJob =
		latestScrapeJob &&
		(["pending", "in_progress"].includes(latestScrapeJob.status || "") ||
			(latestScrapeJob.status === "completed" && !hasMaterializedPages))
			? latestScrapeJob
			: null;
	const activeSyncStatus = activeSyncJob ? deriveScrapeProgress(activeSyncJob) : null;

	useEffect(() => {
		if (mode === "wizard" && websites.length > 0 && !pendingWebsiteUrl) {
			const latestWebsite = websites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || ""))[0];
			if (latestWebsite?.rootUrl) {
				setUrl(latestWebsite.rootUrl);
			}
		}
	}, [mode, pendingWebsiteUrl, websites]);

	useEffect(() => {
		if (mode !== "wizard") {
			return;
		}

		if (pendingWebsiteUrl && websites.some((website) => website.rootUrl === pendingWebsiteUrl)) {
			setPendingWebsiteUrl(null);
			setScrapeStartedAt(null);
			setHasContinueDelayElapsed(false);
		}

		if (hasPendingDocumentTraining && documents.length > 0) {
			setHasPendingDocumentTraining(false);
		}
	}, [documents.length, hasPendingDocumentTraining, mode, pendingWebsiteUrl, websites]);

	useEffect(() => {
		if (!pendingWebsiteUrl || scrapeStartedAt === null) {
			setHasContinueDelayElapsed(false);
			return;
		}

		const remainingDelay = Math.max(0, MIN_WIZARD_SCRAPE_WAIT_MS - (Date.now() - scrapeStartedAt));
		if (remainingDelay === 0) {
			setHasContinueDelayElapsed(true);
			return;
		}

		setHasContinueDelayElapsed(false);
		const timeoutId = setTimeout(() => {
			setHasContinueDelayElapsed(true);
		}, remainingDelay);

		return () => clearTimeout(timeoutId);
	}, [pendingWebsiteUrl, scrapeStartedAt]);

	useEffect(() => {
		if (!latestScrapeJob || mode !== "wizard") {
			return;
		}

		if (latestScrapeJob.url) {
			setPendingWebsiteUrl((prev) => prev ?? latestScrapeJob.url);
		}

		if (latestScrapeJob.startedAt) {
			const startedAt = Date.parse(latestScrapeJob.startedAt);
			if (Number.isFinite(startedAt)) {
				setScrapeStartedAt((prev) => prev ?? startedAt);
			}
		}

		const websiteExists =
			latestScrapeJob.url &&
			websites.some((w) => normalizeHttpUrl(w.rootUrl) === normalizeHttpUrl(latestScrapeJob.url || ""));

		if (
			latestScrapeJob.status === "pending" ||
			latestScrapeJob.status === "in_progress" ||
			(latestScrapeJob.status === "completed" && !websiteExists)
		) {
			setActiveScrapeJobId(latestScrapeJob.jobId);
			return;
		}

		if (latestScrapeJob.status === "completed" || latestScrapeJob.status === "failed") {
			setActiveScrapeJobId(null);
		}
	}, [latestScrapeJob, mode, websites]);

	useEffect(() => {
		if (!activeScrapeJobId) {
			pollingAttemptsRef.current = 0;
			return;
		}

		const intervalId = setInterval(() => {
			if (pollingAttemptsRef.current >= MAX_SCRAPE_POLLING_ATTEMPTS) {
				// Keep sync alive for longer-running Pinecone indexing jobs (~15 minutes max).
				clearInterval(intervalId);
				return;
			}
			pollingAttemptsRef.current += 1;
			void refetch();
		}, 3000);

		return () => clearInterval(intervalId);
	}, [activeScrapeJobId, refetch]);

	// Stop polling if auth fails to avoid infinite refresh loops
	useEffect(() => {
		const status = getErrorStatus(sourcesError as unknown);
		if (status === 401 || status === 403) {
			setActiveScrapeJobId(null);
		}
	}, [sourcesError]);

	const getErrorStatus = (error: unknown): number | undefined => {
		if (typeof error !== "object" || error === null || !("status" in error)) {
			return undefined;
		}
		const status = (error as { status?: unknown }).status;
		return typeof status === "number" ? status : undefined;
	};

	const waitForSourcesConsistency = async (matches: (data: typeof sourcesData) => boolean) => {
		for (let attempt = 0; attempt < 6; attempt += 1) {
			const result = await refetch();
			if (result.error) {
				const status = getErrorStatus(result.error);
				if (status === 429) {
					return false;
				}
				return false;
			}
			if (matches(result.data)) {
				return true;
			}
			await new Promise((resolve) => setTimeout(resolve, 500));
		}

		return false;
	};

	const wizardLockedUrl = mode === "wizard" ? (pendingWebsiteUrl ?? websites[0]?.rootUrl ?? null) : null;
	const isUrlLocked = mode === "wizard" && !!wizardLockedUrl;
	const hasWaitingPeriodElapsed = websites.length > 0 || hasContinueDelayElapsed;

	const validateUrl = (urlString: string): boolean => {
		const normalized = normalizeHttpUrl(urlString.trim());
		return isValidHttpUrl(normalized);
	};

	const handleScrape = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!url.trim()) {
			toast.error("Please enter a URL");
			return;
		}

		if (!validateUrl(url)) {
			toast.error("Please enter a valid URL (e.g., https://example.com)");
			return;
		}

		setScrapeStartedAt(Date.now());

		scrapeWebsite(
			{ url: url.trim() },
			{
				onSuccess: (response) => {
					const normalizedUrl = url.trim();
					const startedAt = response.data?.job?.startedAt ? Date.parse(response.data.job.startedAt) : Date.now();
					setActiveScrapeJobId(response.data?.job?.jobId ?? null);
					setScrapeStartedAt(Number.isFinite(startedAt) ? startedAt : Date.now());
					toast.success("Website training started. You can continue while it runs.");
					if (mode === "wizard") {
						setUrl(normalizedUrl);
						setPendingWebsiteUrl(normalizedUrl);
					} else {
						setUrl("");
					}
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
					setActiveScrapeJobId(null);
					setScrapeStartedAt(null);
					setHasContinueDelayElapsed(false);
				},
			},
		);
	};

	const addFilesWithinLimit = (files: File[]) => {
		const { validFiles, invalidFiles } = splitSupportedDocumentFiles(files);
		if (invalidFiles.length > 0) {
			toast.error(UNSUPPORTED_DOCUMENT_TYPE_MESSAGE);
		}

		if (validFiles.length === 0) {
			return;
		}

		setSelectedFiles((prev) => {
			if (documentLimit === null) {
				return [...prev, ...validFiles];
			}

			const availableSlots = Math.max(0, documentLimit - uploadedDocumentsCount - prev.length);
			if (availableSlots === 0) {
				toast.error(
					`Your ${planType} plan allows ${documentLimit} documents. Delete an uploaded document or upgrade to add more.`,
				);
				return prev;
			}

			if (validFiles.length > availableSlots) {
				toast.error(`Only ${availableSlots} more document(s) can be added on your ${planType} plan.`);
			}

			return [...prev, ...validFiles.slice(0, availableSlots)];
		});
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		addFilesWithinLimit(Array.from(e.target.files || []));
	};

	const handleFilesSelected = (files: File[]) => {
		addFilesWithinLimit(files);
	};

	const handleRemoveFile = (index: number) => {
		setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
	};

	const handleUploadDocuments = () => {
		if (selectedFiles.length === 0) {
			toast.error("Please select at least one document");
			return;
		}

		const { invalidFiles } = splitSupportedDocumentFiles(selectedFiles);
		if (invalidFiles.length > 0) {
			toast.error(UNSUPPORTED_DOCUMENT_TYPE_MESSAGE);
			return;
		}

		uploadDocuments(selectedFiles, {
			onSuccess: (response) => {
				const limitExceededCount = response?.data?.results?.filter((r) => r.limitExceeded).length || 0;
				const successCount = response?.data?.successCount ?? selectedFiles.length;
				const expectedDocumentUrls = (response?.data?.results || [])
					.filter((result) => result.success)
					.map((result) => `document://${result.filename}`);

				if (limitExceededCount > 0) {
					toast.error(
						response?.data?.upgradeMessage || response?.message || "Document limit reached. Upgrade to continue.",
					);
				} else {
					toast.success(response?.message || `${successCount} document(s) uploaded successfully!`);
				}

				setSelectedFiles([]);
				if (fileInputRef.current) {
					fileInputRef.current.value = "";
				}
				if (successCount > 0 && mode === "wizard") {
					setHasPendingDocumentTraining(true);
					void waitForSourcesConsistency((data) => {
						const currentDocuments = data?.documents || [];
						if (expectedDocumentUrls.length > 0) {
							return expectedDocumentUrls.every((url) => currentDocuments.some((document) => document.url === url));
						}

						return currentDocuments.length >= documents.length + successCount;
					});
				}
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isScraping = isScrapingWeb || !!activeScrapeJobId;
	const visibleWebsites = useMemo(() => (isDeleteAllSyncing ? [] : websites), [isDeleteAllSyncing, websites]);
	const isUrlBlocked = mode !== "wizard" && (visibleWebsites.length > 0 || isScraping);
	const visibleDocuments = useMemo(() => (isDeleteAllSyncing ? [] : documents), [isDeleteAllSyncing, documents]);
	const isPending =
		isScraping || isDeletingSource || isDeletingPage || isDeletingAll || isUploading || isDeleteAllSyncing;
	const isNavigationBlocked = isDeletingSource || isDeletingPage || isDeletingAll || isUploading || isDeleteAllSyncing;
	const hasWebsiteTraining = mode === "wizard" && (visibleWebsites.length > 0 || !!pendingWebsiteUrl);
	const isTrainingDone = mode === "wizard" && visibleWebsites.length > 0;
	const canProceed =
		mode === "wizard" &&
		(visibleWebsites.length > 0 || (!!pendingWebsiteUrl && hasWaitingPeriodElapsed)) &&
		!isNavigationBlocked;
	const sortedWebsites = useMemo(
		() => visibleWebsites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleWebsites],
	);
	const sortedDocuments = useMemo(
		() => visibleDocuments.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleDocuments],
	);
	const planType = normalizeDocumentPlanType(sourcesData?.documentUsage?.planType ?? user?.plan_type);
	const uploadedDocumentsCount = sourcesData?.documentUsage?.documentsUsed ?? documents.length;
	const documentLimit = sourcesData?.documentUsage?.documentsLimit ?? getDocumentPlanLimit(planType);
	const documentsRemaining = documentLimit === null ? null : Math.max(0, documentLimit - uploadedDocumentsCount);
	const isDocumentLimitReached = documentLimit !== null && documentsRemaining === 0;

	const handleDeleteWebsite = (websiteUrl: string) => {
		if (!window.confirm("Delete this entire website and all its pages?")) {
			return;
		}
		setDeletingWebsiteUrl(websiteUrl);
		deleteSource(websiteUrl, {
			onSuccess: () => {
				toast.success("Website deleted successfully");
				setDeletingWebsiteUrl(null);
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete website");
				setDeletingWebsiteUrl(null);
			},
		});
	};

	const handleDeletePage = (pageUrl: string) => {
		setDeletingPageUrl(pageUrl);
		deletePage(pageUrl, {
			onSuccess: () => {
				toast.success("Page deleted successfully");
				setDeletingPageUrl(null);
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete page");
				setDeletingPageUrl(null);
			},
		});
	};

	const handleDeleteDocument = (docUrl: string) => {
		setDeletingDocumentUrl(docUrl);
		deleteSource(docUrl, {
			onSuccess: () => {
				toast.success("Document deleted successfully");
				setDeletingDocumentUrl(null);
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete document");
				setDeletingDocumentUrl(null);
			},
		});
	};

	const handleDeleteAllData = () => {
		if (websites.length === 0 && documents.length === 0) {
			toast.error("No data sources to delete");
			return;
		}
		setIsDeleteAllModalOpen(true);
	};

	const waitForDeleteAllConsistency = async () => {
		setIsDeleteAllSyncing(true);

		for (let attempt = 0; attempt < 8; attempt += 1) {
			const result = await refetch();
			if (result.error) {
				const status = getErrorStatus(result.error);
				if (status === 429) {
					setIsDeleteAllSyncing(false);
					return false;
				}
				setIsDeleteAllSyncing(false);
				return false;
			}
			const currentWebsites = result.data?.websites || [];
			const currentDocuments = result.data?.documents || [];

			if (currentWebsites.length === 0 && currentDocuments.length === 0) {
				setIsDeleteAllSyncing(false);
				return true;
			}

			await new Promise((resolve) => setTimeout(resolve, 700));
		}

		setIsDeleteAllSyncing(false);
		return false;
	};

	const confirmDeleteAllData = async () => {
		try {
			await deleteAllSourcesAsync();
			setPendingWebsiteUrl(null);
			setHasPendingDocumentTraining(false);
			const isConsistent = await waitForDeleteAllConsistency();
			setIsDeleteAllModalOpen(false);
			if (isConsistent) {
				toast.success("All data sources deleted");
			} else {
				toast.success("Delete requested. Data will disappear shortly.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to delete all data sources");
			setIsDeleteAllSyncing(false);
		}
	};

	const handleDeleteAllDocuments = async () => {
		if (sortedDocuments.length === 0) {
			return;
		}
		if (!window.confirm("Delete all uploaded documents?")) {
			return;
		}
		try {
			await Promise.all(sortedDocuments.map((doc) => deleteSourceAsync(doc.url)));
			toast.success("All documents deleted");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to delete all documents");
		}
	};

	if (isLoadingSources) {
		return (
			<div className="w-full flex-1 min-h-50 flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A]  dark:border-[#2A2A2A]  pb-7.5 px-5 rounded-[5px]">
				<div className="mx-auto pt-3">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="text-[36px]! !font-normal dark:text-white text-[#202224]">Data Sources</h1>
							<p className="dark:text-white/60 text-base !mb-0">Manage your scraped websites and uploaded documents</p>
						</div>
					</div>
				</div>

				<div className="w-full  min-h-full flex flex-col gap-6  ">
					<div className="w-full mx-auto bg-white dark:bg-[#0A0A0A] rounded-2xl">
						<form onSubmit={handleScrape} noValidate className=" flex items-end w-full gap-2 justify-between">
							<div className="w-full">
								<div className="space-y-2 mt-3">
									<label htmlFor="scrape-url" className="text-[16px] font-medium leading-6 mb-2 inline-block">
										Your website
									</label>
									<div className="relative">
										<Input
											id="scrape-url"
											type="text"
											variant="auth"
											placeholder="www.yourwebsite.com"
											value={
												isUrlBlocked
													? (sortedWebsites[0]?.rootUrl ?? url)
													: mode === "wizard" && wizardLockedUrl
														? wizardLockedUrl
														: url
											}
											onChange={(e) => setUrl(e.target.value)}
											disabled={isPending || isUrlLocked || isUrlBlocked}
											className="h-12 bg-white dark:bg-[#121212] shadow-[0px] !pl-6 rounded-[10px] !ml-0 border dark:border-[#484848] text-[#222222] dark:text-white focus:shadow-[0px]"
										/>
									</div>
								</div>
							</div>

							<div>
								<Button
									type="submit"
									disabled={isPending || isUrlLocked || isUrlBlocked}
									className={`h-12 ${isUrlLocked ? "bg-green-600 hover:bg-green-600" : "border border-[#222222] dark:bg-black text-white hover:bg-[#222222] hover:text-white"}`}
								>
									{isScraping || !!activeScrapeJobId ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Training Website...
										</>
									) : isUrlLocked ? (
										<span className="text-white">Training Done</span>
									) : (
										<>Train your Agent</>
									)}
								</Button>
							</div>
						</form>
						{activeSyncJob && (
							<div className="mt-4 rounded-[10px] border border-[#FB9C87]/30 bg-[#FB9C87]/8 p-4 dark:border-[#FB9C87]/40 dark:bg-[#1A0F0B]">
								<div className="flex items-start gap-3">
									<Loader2 className="h-4 w-4 animate-spin text-[#FB9C87] mt-0.5 shrink-0" />
									<div className="min-w-0 flex-1">
										<p className="mb-0 text-sm font-medium dark:text-white">
											{activeSyncStatus?.phase === "indexing"
												? "Syncing to knowledge base..."
												: "Scraping pages in progress"}
										</p>
										<p className="mt-1.5 mb-0 break-all text-sm dark:text-white/75">{activeSyncJob.url}</p>
										{(activeSyncJob.progress?.scrapedPages ?? 0) > 0 && (
											<p className="mt-1 mb-0 text-xs dark:text-white/65">
												{activeSyncStatus?.phase === "indexing"
													? `Syncing ${activeSyncJob.progress?.storedPages ?? 0} of ${activeSyncJob.progress?.scrapedPages ?? 0} pages to knowledge base`
													: `Scraped ${activeSyncJob.progress?.scrapedPages ?? 0}${activeSyncJob.progress?.totalPages ? ` of ${activeSyncJob.progress.totalPages}` : ""} pages`}
											</p>
										)}
									</div>
								</div>
							</div>
						)}
						{mode === "wizard" && pendingWebsiteUrl && (
							<p className="mt-3 text-xs text-[#FB9C87]">
								Website training continues in the background. You can move to the next step after a few seconds.
							</p>
						)}

						{isUrlBlocked && !isScraping && (
							<p className="mt-2 text-xs dark:text-white/50 text-[#666]">
								Delete the website below to train a different URL.
							</p>
						)}

						{/* Document Upload Section */}
						<div className="mt-5">
							<label htmlFor="upload-documents" className="text-[16px] font-medium leading-6 mb-2 inline-block">
								Upload Documents
							</label>
							<UploadDropzone2
								label="Upload Documents"
								helperText="Drag and drop your files here or upload files."
								disabled={isPending || isDocumentLimitReached}
								multiple
								accept={DOCUMENT_UPLOAD_ACCEPT}
								onFilesSelected={handleFilesSelected}
							/>

							<input
								ref={fileInputRef}
								type="file"
								accept={DOCUMENT_UPLOAD_ACCEPT}
								multiple
								onChange={handleFileSelect}
								className="hidden"
								disabled={isPending || isDocumentLimitReached}
							/>

							<div className="flex items-center justify-between pt-5">
								<p className="text-sm dark:text-white">
									{selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No files selected"}
								</p>
								<Button
									onClick={handleUploadDocuments}
									disabled={isPending || selectedFiles.length === 0}
									className="h-12"
								>
									{isUploading ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Training...
										</>
									) : (
										<>
											<Upload className="mr-2 h-5 w-5" />
											Train Documents
										</>
									)}
								</Button>
							</div>

							{selectedFiles.length > 0 && (
								<div className="bg-[#F3F4F8] dark:bg-[#121212] rounded-lg p-4 mt-4">
									<p className="text-sm font-medium text-[#202224] dark:text-white mb-3">
										Selected Files ({selectedFiles.length}):
									</p>
									<div className="space-y-2 max-h-60 overflow-y-auto">
										{selectedFiles.map((file, index) => (
											<div
												key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
												className="flex items-center justify-between bg-[#F3F4F8] dark:bg-[#121212] p-3 rounded-lg border border-[#202224]"
											>
												<div className="flex items-center gap-3 flex-1 min-w-0">
													<FileText className="h-4 w-4 text-pink-400 shrink-0" />
													<span className="text-sm text-pink-400 truncate">{file.name}</span>
													<span className="text-xs text-pink-400 shrink-0">({(file.size / 1024).toFixed(1)} KB)</span>
												</div>
												<button
													onClick={() => handleRemoveFile(index)}
													className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors shrink-0"
													disabled={isPending}
												>
													<X className="h-4 w-4 text-gray-500" />
												</button>
											</div>
										))}
									</div>
								</div>
							)}
						</div>

						<ScrapedWebsitesSection
							websites={sortedWebsites}
							isPending={isPending}
							deletingWebsiteUrl={deletingWebsiteUrl}
							deletingPageUrl={deletingPageUrl}
							activeTrainingRootUrl={activeSyncJob?.url ?? null}
							activeSyncJob={activeSyncJob}
							onDeleteAll={handleDeleteAllData}
							onDeleteWebsite={handleDeleteWebsite}
							onDeletePage={handleDeletePage}
						/>

						{sortedDocuments.length > 0 && (
							<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-4 mt-4">
								<div className="mb-3 flex items-center justify-between gap-3">
									<div className="flex items-center gap-2">
										{/* <CheckCircle2 className="h-4 w-4 text-green-600" /> */}
										<h2 className="text-base dark:text-white">Trained Documents ({sortedDocuments.length})</h2>
									</div>
									<Button
										variant="outline"
										size="sm"
										onClick={handleDeleteAllDocuments}
										disabled={isPending}
										className="text-red-600 border-red-200 hover:bg-red-50"
									>
										<Trash2 className="h-4 w-4 mr-1" />
										Delete All
									</Button>
								</div>

								<div className="space-y-2">
									{sortedDocuments.map((doc) => (
										<div
											key={doc.url}
											className="flex items-center justify-between !rounded-[5px] !bg-transparent border dark:border-[#484848] dark:text-white p-3"
										>
											<div className="flex min-w-0 items-start gap-3">
												<FileText className="h-4 w-4 shrink-0 text-green-600" />
												<div className="min-w-0">
													<p className="truncate text-sm font-medium dark:text-white !mb-2">
														{doc.title || doc.url?.replace("document://", "")}
													</p>
													<p className="truncate text-xs dark:text-white/70 !mb-0">{doc.filename || doc.url}</p>
												</div>
											</div>
											<Button
												variant="ghost"
												size="sm"
												onClick={() => handleDeleteDocument(doc.url)}
												disabled={isPending}
												className="text-red-600 hover:bg-red-50"
											>
												{deletingDocumentUrl === doc.url ? (
													<Loader2 className="h-4 w-4 animate-spin" />
												) : (
													<Trash2 className="h-4 w-4" />
												)}
											</Button>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Next Button */}
						{mode === "wizard" && onNext && (
							<div className="mt-4 flex justify-end border-t border-[#202026] pt-4">
								<Button
									onClick={onNext}
									disabled={!canProceed}
									variant="next_step_button"
									className="w-full rounded-[10px] border border-[#202026] md:w-[50%]"
								>
									{canProceed ? (
										<>Next: Customize Widget</>
									) : pendingWebsiteUrl ? (
										"Preparing training..."
									) : (
										"Complete training to continue"
									)}
								</Button>
							</div>
						)}

						<Dialog open={isDeleteAllModalOpen} onOpenChange={setIsDeleteAllModalOpen}>
							<DialogContent className="sm:max-w-md">
								<DialogHeader>
									<DialogTitle>Delete All Data Sources?</DialogTitle>
									<DialogDescription>
										This will permanently delete all scraped websites and uploaded documents from your account.
									</DialogDescription>
								</DialogHeader>
								<DialogFooter>
									<Button
										variant="secondary"
										onClick={() => setIsDeleteAllModalOpen(false)}
										disabled={isDeletingAll || isDeleteAllSyncing}
									>
										No
									</Button>
									<Button
										variant="destructive"
										onClick={confirmDeleteAllData}
										disabled={isDeletingAll || isDeleteAllSyncing}
									>
										{isDeletingAll || isDeleteAllSyncing ? (
											<>
												<Loader2 className="mr-2 h-4 w-4 animate-spin" />
												Deleting...
											</>
										) : (
											"Yes, Delete All"
										)}
									</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</div>
			</div>
		</div>
	);
}
