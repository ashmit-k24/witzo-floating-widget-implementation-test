"use client";

import UploadDropzone2 from "@/components/Atoms/UploadDropzone/UploadDropzone2";
import ScrapeProgressCard from "@/components/Molecules/Dashboard/ScrapeProgressCard";
import ScrapedWebsitesSection from "@/components/Molecules/Dashboard/DataSource/ScrapedWebsitesSection";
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
import {
	DOCUMENT_UPLOAD_ACCEPT,
	splitSupportedDocumentFiles,
	UNSUPPORTED_DOCUMENT_TYPE_MESSAGE,
} from "@/lib/documentUpload";
import { isValidHttpUrl, normalizeHttpUrl } from "@/lib/inputSecurity";
import {
	clearSourcesRefreshSessionLock,
	getActiveScrapeSessionJob,
	getPersistedPendingScrapeUrl,
	setPersistedPendingScrapeUrl,
} from "@/lib/scrapeSessionState";
import { useAuth } from "@/providers/AuthProvider";
import {
	type ScrapeJob,
	useDeleteAllSources,
	useDeletePage,
	useDeleteSource,
	useFetchSources,
	useFetchScrapeProgress,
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
const DELETE_JOB_MODES = new Set<ScrapeJob["mode"]>(["delete_source", "delete_page", "delete_all"]);

const isDeleteJobMode = (mode?: ScrapeJob["mode"]) => DELETE_JOB_MODES.has(mode);

export default function DataSourceTab({ onNext, mode = "wizard" }: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const [pendingWebsiteUrl, setPendingWebsiteUrl] = useState<string | null>(() => getPersistedPendingScrapeUrl());
	const [hasPendingDocumentTraining, setHasPendingDocumentTraining] = useState(false);
	const [deletingWebsiteUrls, setDeletingWebsiteUrls] = useState<string[]>([]);
	const [deletingPageUrls, setDeletingPageUrls] = useState<string[]>([]);
	const [deletingDocumentUrls, setDeletingDocumentUrls] = useState<string[]>([]);
	const [isDeleteAllModalOpen, setIsDeleteAllModalOpen] = useState(false);
	const [isDeleteAllSyncing, setIsDeleteAllSyncing] = useState(false);
	const [isDeleteAllBackgroundPending, setIsDeleteAllBackgroundPending] = useState(false);
	const [scrapeStartedAt, setScrapeStartedAt] = useState<number | null>(null);
	const [hasContinueDelayElapsed, setHasContinueDelayElapsed] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const handledTerminalProgressJobIdRef = useRef<string | null>(null);

	// Hooks
	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const { mutateAsync: deleteSourceAsync } = useDeleteSource();
	const { mutateAsync: deletePageAsync } = useDeletePage();
	const { mutateAsync: deleteAllSourcesAsync, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();
	const sessionScrapeJob = getActiveScrapeSessionJob();
	const sessionJobUrl = sessionScrapeJob && !isDeleteJobMode(sessionScrapeJob.mode) ? sessionScrapeJob.url : null;
	const sessionProgressJobId =
		sessionScrapeJob && !isDeleteJobMode(sessionScrapeJob.mode) && sessionScrapeJob.jobId !== "session-pending"
			? sessionScrapeJob.jobId
			: null;
	const backendScrapeJob =
		sourcesData?.scrapeJob && !isDeleteJobMode(sourcesData.scrapeJob.mode) ? sourcesData.scrapeJob : null;
	const backendJobUrl = backendScrapeJob?.url ?? null;
	const effectivePendingWebsiteUrl = pendingWebsiteUrl ?? sessionJobUrl ?? backendJobUrl;
	const progressJobId = sessionProgressJobId ?? backendScrapeJob?.jobId ?? null;
	const { data: scrapeProgressData } = useFetchScrapeProgress(progressJobId, Boolean(progressJobId));
	const activeProgress =
		scrapeProgressData &&
		(scrapeProgressData.mode === "scrape" || scrapeProgressData.mode === "retrain") &&
		["pending", "in_progress"].includes(scrapeProgressData.status) &&
		websites.length === 0
			? scrapeProgressData
			: null;
	const shouldShowPlaceholderProgress =
		!activeProgress &&
		websites.length === 0 &&
		(isScrapingWeb ||
			sessionScrapeJob?.jobId === "session-pending" ||
			backendScrapeJob?.status === "pending" ||
			backendScrapeJob?.status === "in_progress");
	const placeholderProgress =
		shouldShowPlaceholderProgress && effectivePendingWebsiteUrl
			? {
					jobId: progressJobId ?? "session-pending",
					mode: "scrape" as const,
					url: effectivePendingWebsiteUrl,
					currentUrl: effectivePendingWebsiteUrl,
					status: "pending" as const,
					percent: 1,
					stage: "queued",
					stageLabel: "Training queued",
					pageProgress: {
						totalPages: 0,
						scrapedPages: 0,
						storedPages: 0,
					},
					milestones: [],
					startedAt: new Date().toISOString(),
				}
			: null;
	const activeSyncJob =
		effectivePendingWebsiteUrl && websites.length === 0
			? ({
					jobId: "session-pending",
					url: effectivePendingWebsiteUrl,
					mode: "scrape",
					status: "in_progress",
				} satisfies ScrapeJob)
			: null;
	useEffect(() => {
		const restoredPendingUrl = getPersistedPendingScrapeUrl() ?? getActiveScrapeSessionJob()?.url ?? null;
		if (restoredPendingUrl) {
			setPendingWebsiteUrl((currentUrl) => currentUrl ?? restoredPendingUrl);
		}
	}, []);

	useEffect(() => {
		if (!pendingWebsiteUrl && websites.length === 0) {
			const fallbackPendingUrl = backendJobUrl ?? sessionJobUrl ?? null;
			if (fallbackPendingUrl) {
				setPendingWebsiteUrl(fallbackPendingUrl);
			}
		}
	}, [backendJobUrl, pendingWebsiteUrl, sessionJobUrl, websites.length]);

	useEffect(() => {
		const currentJobId = scrapeProgressData?.jobId ?? null;
		const currentStatus = scrapeProgressData?.status;

		if (!currentJobId || !currentStatus) {
			return;
		}

		if (currentStatus === "pending" || currentStatus === "in_progress") {
			if (handledTerminalProgressJobIdRef.current === currentJobId) {
				handledTerminalProgressJobIdRef.current = null;
			}
			return;
		}

		if (handledTerminalProgressJobIdRef.current === currentJobId) {
			return;
		}

		handledTerminalProgressJobIdRef.current = currentJobId;
		clearSourcesRefreshSessionLock();
		setPendingWebsiteUrl(null);
		setScrapeStartedAt(null);
		setHasContinueDelayElapsed(false);
		void refetch();
	}, [refetch, scrapeProgressData?.jobId, scrapeProgressData?.status]);

	useEffect(() => {
		if (mode === "wizard" && websites.length > 0 && !pendingWebsiteUrl) {
			const latestWebsite = websites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || ""))[0];
			if (latestWebsite?.rootUrl) {
				setUrl(latestWebsite.rootUrl);
			}
		}
	}, [mode, pendingWebsiteUrl, websites]);

	useEffect(() => {
		setPersistedPendingScrapeUrl(effectivePendingWebsiteUrl);
	}, [effectivePendingWebsiteUrl]);

	useEffect(() => {
		if (effectivePendingWebsiteUrl && websites.length > 0) {
			setPendingWebsiteUrl(null);
			clearSourcesRefreshSessionLock();
			setScrapeStartedAt(null);
			setHasContinueDelayElapsed(false);
		}

		if (hasPendingDocumentTraining && documents.length > 0) {
			setHasPendingDocumentTraining(false);
		}

		if (isDeleteAllBackgroundPending && websites.length === 0 && documents.length === 0) {
			setIsDeleteAllBackgroundPending(false);
		}
	}, [
		documents.length,
		effectivePendingWebsiteUrl,
		hasPendingDocumentTraining,
		isDeleteAllBackgroundPending,
		websites.length,
	]);

	useEffect(() => {
		if (!effectivePendingWebsiteUrl || scrapeStartedAt === null) {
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
	}, [effectivePendingWebsiteUrl, scrapeStartedAt]);

	const getErrorStatus = (error: unknown): number | undefined => {
		if (typeof error !== "object" || error === null || !("status" in error)) {
			return undefined;
		}
		const status = (error as { status?: unknown }).status;
		return typeof status === "number" ? status : undefined;
	};

	const addUniqueValue = (values: string[], nextValue: string) =>
		values.includes(nextValue) ? values : [...values, nextValue];

	const removeValue = (values: string[], targetValue: string) => values.filter((value) => value !== targetValue);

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

		const normalizedUrl = normalizeHttpUrl(url.trim());
		setScrapeStartedAt(Date.now());
		setPendingWebsiteUrl(normalizedUrl);

		scrapeWebsite(
			{ url: normalizedUrl },
			{
				onSuccess: (response) => {
					const startedAt = response.data?.job?.startedAt ? Date.parse(response.data.job.startedAt) : Date.now();
					setScrapeStartedAt(Number.isFinite(startedAt) ? startedAt : Date.now());
					setPendingWebsiteUrl(normalizedUrl);
					toast.success("Website training started. You can continue while it runs.");
					if (mode === "wizard") {
						setUrl(normalizedUrl);
					} else {
						setUrl(normalizedUrl);
					}
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
					setPendingWebsiteUrl(null);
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

	const isScraping = isScrapingWeb || !!activeSyncJob;
	const visibleWebsites = useMemo(() => {
		if (isDeleteAllSyncing || isDeleteAllBackgroundPending) {
			return [];
		}

		return websites
			.filter(
				(website) =>
					!deletingWebsiteUrls.some(
						(deletingUrl) => normalizeHttpUrl(deletingUrl) === normalizeHttpUrl(website.rootUrl),
					),
			)
			.map((website) => ({
				...website,
				pages: (website.pages || []).filter(
					(page) =>
						!deletingPageUrls.some((deletingUrl) => normalizeHttpUrl(deletingUrl) === normalizeHttpUrl(page.url)),
				),
			}));
	}, [deletingPageUrls, deletingWebsiteUrls, isDeleteAllBackgroundPending, isDeleteAllSyncing, websites]);
	const isUrlBlocked = mode !== "wizard" && (visibleWebsites.length > 0 || !!effectivePendingWebsiteUrl);
	const visibleDocuments = useMemo(() => {
		if (isDeleteAllSyncing || isDeleteAllBackgroundPending) {
			return [];
		}

		return documents.filter((document) => !deletingDocumentUrls.includes(document.url));
	}, [deletingDocumentUrls, documents, isDeleteAllBackgroundPending, isDeleteAllSyncing]);
	const isPending = isScraping || isUploading || isDeleteAllSyncing;
	const isNavigationBlocked = isUploading || isDeleteAllSyncing;
	const hasWebsiteTraining = mode === "wizard" && (visibleWebsites.length > 0 || !!pendingWebsiteUrl);
	const isTrainingDone = mode === "wizard" && visibleWebsites.length > 0;
	const hasWaitingPeriodElapsed = websites.length > 0 || hasContinueDelayElapsed;
	const canProceed =
		mode === "wizard" &&
		(visibleWebsites.length > 0 || (!!effectivePendingWebsiteUrl && hasWaitingPeriodElapsed)) &&
		!isNavigationBlocked;
	const sortedWebsites = useMemo(
		() => visibleWebsites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleWebsites],
	);
	const wizardLockedUrl = mode === "wizard" ? (effectivePendingWebsiteUrl ?? websites[0]?.rootUrl ?? null) : null;
	const standaloneLockedUrl =
		mode !== "wizard" ? (effectivePendingWebsiteUrl ?? activeSyncJob?.url ?? sortedWebsites[0]?.rootUrl ?? null) : null;
	const isUrlLocked = mode === "wizard" && !!wizardLockedUrl;
	const sortedDocuments = useMemo(
		() => visibleDocuments.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleDocuments],
	);
	const planType = normalizeDocumentPlanType(sourcesData?.documentUsage?.planType ?? user?.plan_type);
	const uploadedDocumentsCount = sourcesData?.documentUsage?.documentsUsed ?? documents.length;
	const documentLimit = sourcesData?.documentUsage?.documentsLimit ?? getDocumentPlanLimit(planType);
	const documentsRemaining = documentLimit === null ? null : Math.max(0, documentLimit - uploadedDocumentsCount);
	const isDocumentLimitReached = documentLimit !== null && documentsRemaining === 0;

	const handleDeleteWebsite = async (websiteUrl: string) => {
		if (!window.confirm("Delete this entire website and all its pages?")) {
			return;
		}
		setDeletingWebsiteUrls((prev) => addUniqueValue(prev, websiteUrl));
		try {
			const response = await deleteSourceAsync(websiteUrl);
			toast.success(response.message || "Website deletion started");
			void response;
		} catch (error) {
			setDeletingWebsiteUrls((prev) => removeValue(prev, websiteUrl));
			toast.error(error instanceof Error ? error.message : "Failed to delete website");
		}
	};

	const handleDeletePage = async (pageUrl: string) => {
		setDeletingPageUrls((prev) => addUniqueValue(prev, pageUrl));
		try {
			const response = await deletePageAsync(pageUrl);
			toast.success(response.message || "Page deletion started");
			void response;
		} catch (error) {
			setDeletingPageUrls((prev) => removeValue(prev, pageUrl));
			toast.error(error instanceof Error ? error.message : "Failed to delete page");
		}
	};

	const handleDeleteDocument = async (docUrl: string) => {
		setDeletingDocumentUrls((prev) => addUniqueValue(prev, docUrl));
		try {
			const response = await deleteSourceAsync(docUrl);
			toast.success(response.message || "Document deletion started");
			void response;
		} catch (error) {
			setDeletingDocumentUrls((prev) => removeValue(prev, docUrl));
			toast.error(error instanceof Error ? error.message : "Failed to delete document");
		}
	};

	const handleDeleteAllData = () => {
		if (websites.length === 0 && documents.length === 0) {
			toast.error("No data sources to delete");
			return;
		}
		setIsDeleteAllModalOpen(true);
	};

	const confirmDeleteAllData = async () => {
		try {
			setIsDeleteAllSyncing(true);
			const response = await deleteAllSourcesAsync();
			setPendingWebsiteUrl(null);
			setHasPendingDocumentTraining(false);
			setPersistedPendingScrapeUrl(null);
			clearSourcesRefreshSessionLock();
			setDeletingWebsiteUrls([]);
			setDeletingPageUrls([]);
			setDeletingDocumentUrls([]);
			setIsDeleteAllBackgroundPending(true);
			setIsDeleteAllModalOpen(false);
			toast.success(response.message || "Deleting all data sources in the background");
		} catch (error) {
			setIsDeleteAllBackgroundPending(false);
			toast.error(error instanceof Error ? error.message : "Failed to delete all data sources");
		} finally {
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
			for (const doc of sortedDocuments) {
				setDeletingDocumentUrls((prev) => addUniqueValue(prev, doc.url));
				await deleteSourceAsync(doc.url);
			}
			toast.success("Deleting all documents in the background");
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
													? (standaloneLockedUrl ?? sortedWebsites[0]?.rootUrl ?? url)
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
									{isScraping ? (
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
						{activeSyncJob && (activeProgress || placeholderProgress) ? (
							<ScrapeProgressCard
								progress={activeProgress ?? placeholderProgress!}
								url={effectivePendingWebsiteUrl}
								className="mt-4"
							/>
						) : null}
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

						{mode !== "wizard" && isDeleteAllBackgroundPending && !effectivePendingWebsiteUrl && (
							<div className="mt-4 rounded-[5px] border border-[#FB9C87] bg-[#FB9C87]/8 p-4 text-sm text-[#202224] dark:text-white">
								<p className="mb-0 font-medium">Deleting previous data in the background.</p>
								<p className="mb-0 mt-1 opacity-80">
									You can enter a new website URL now. We&apos;ll finish clearing the old data in the background.
								</p>
							</div>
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
							isPending={isScraping || isUploading}
							deletingWebsiteUrls={deletingWebsiteUrls}
							deletingPageUrls={deletingPageUrls}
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
										disabled={isScraping || isUploading}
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
												disabled={isScraping || isUploading}
												className="text-red-600 hover:bg-red-50"
											>
												{deletingDocumentUrls.includes(doc.url) ? (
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
