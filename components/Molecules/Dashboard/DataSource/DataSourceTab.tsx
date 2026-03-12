"use client";

import UploadDropzone2 from "@/components/Atoms/UploadDropzone/UploadDropzone2";
import ScrapedWebsitesSection from "@/components/Molecules/Dashboard/DataSource/ScrapedWebsitesSection";
import {
	deriveScrapeProgress,
	getScrapePhaseLabel,
	type ScrapeJobProgressSnapshot,
	type ScrapePhase,
} from "@/components/Molecules/Dashboard/scrapePhase";
import SidebarToggle from "@/components/Organisms/Dashboard/SidebarToggle";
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
import { frontendAxios } from "@/config/axios";
import { getDocumentPlanLimit, normalizeDocumentPlanType } from "@/lib/documentPlanLimits";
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
	const [scrapeProgress, setScrapeProgress] = useState(0);
	const [scrapeProgressTarget, setScrapeProgressTarget] = useState(0);
	const [scrapePhase, setScrapePhase] = useState<ScrapePhase>("idle");
	const [activeScrapeUrl, setActiveScrapeUrl] = useState<string | null>(null);
	const [activeScrapeJobId, setActiveScrapeJobId] = useState<string | null>(null);
	const [scrapeStartedAt, setScrapeStartedAt] = useState<number | null>(null);
	const [hasContinueDelayElapsed, setHasContinueDelayElapsed] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const progressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	// Hooks
	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const { mutate: deleteSource, mutateAsync: deleteSourceAsync, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deletePage, isPending: isDeletingPage } = useDeletePage();
	const { mutateAsync: deleteAllSourcesAsync, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();
	const latestScrapeJob = sourcesData?.scrapeJob ?? null;
	const activeSyncJob =
		latestScrapeJob && ["pending", "in_progress"].includes(latestScrapeJob.status || "") ? latestScrapeJob : null;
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
		if (!isScrapingWeb) {
			return;
		}

		setScrapePhase("starting");
		setScrapeProgress((prev) => (prev > 0 ? prev : 1));
		setScrapeProgressTarget((prev) => Math.max(prev, 6));
	}, [isScrapingWeb]);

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
			setActiveScrapeUrl((prev) => prev ?? latestScrapeJob.url);
		}

		if (latestScrapeJob.startedAt) {
			const startedAt = Date.parse(latestScrapeJob.startedAt);
			if (Number.isFinite(startedAt)) {
				setScrapeStartedAt((prev) => prev ?? startedAt);
			}
		}

		if (latestScrapeJob.status === "pending" || latestScrapeJob.status === "in_progress") {
			setActiveScrapeJobId(latestScrapeJob.jobId);
			return;
		}

		if (latestScrapeJob.status === "completed" || latestScrapeJob.status === "failed") {
			setActiveScrapeJobId(null);
		}
	}, [latestScrapeJob, mode]);

	useEffect(() => {
		if (scrapeProgress === scrapeProgressTarget) {
			return;
		}

		const intervalId = setInterval(() => {
			setScrapeProgress((prev) => {
				if (prev === scrapeProgressTarget) {
					return prev;
				}

				if (prev < scrapeProgressTarget) {
					return Math.min(prev + 1, scrapeProgressTarget);
				}

				return Math.max(prev - 1, scrapeProgressTarget);
			});
		}, 22);

		return () => clearInterval(intervalId);
	}, [scrapeProgress, scrapeProgressTarget]);

	useEffect(() => {
		if (!activeScrapeJobId) {
			return;
		}

		let isCancelled = false;

		const syncLatestScrapeStatus = async () => {
			try {
				const response = await frontendAxios.get("/scraper/latest-status", {
					params: { _t: Date.now() },
				});

				if (isCancelled || response.status !== 200 || !response.data?.success) {
					return;
				}

				const job = response.data.data as
					| (ScrapeJobProgressSnapshot & {
							url?: string;
					  })
					| null;

				if (!job) {
					return;
				}

				if (activeScrapeUrl && job.url && job.url !== activeScrapeUrl) {
					return;
				}

				const nextStatus = deriveScrapeProgress(job);
				setScrapeProgressTarget((prev) => Math.max(prev, nextStatus.progress));
				setScrapePhase(nextStatus.phase);

				if (job.status === "completed") {
					setActiveScrapeJobId(null);
					setActiveScrapeUrl(null);
					setScrapePhase("finalizing");
					setScrapeProgressTarget(100);
					await refetch();
					resetScrapeProgress();
					return;
				}

				if (job.status === "failed") {
					setActiveScrapeJobId(null);
					setActiveScrapeUrl(null);
					setPendingWebsiteUrl((current) => (websites.some((website) => website.rootUrl === current) ? current : null));
					setScrapeStartedAt(null);
					setHasContinueDelayElapsed(false);
					setScrapeProgress(0);
					setScrapeProgressTarget(0);
					setScrapePhase("idle");
				}
			} catch {
				// Ignore transient polling errors while background training is in progress.
			}
		};

		void syncLatestScrapeStatus();
		const intervalId = setInterval(() => {
			void syncLatestScrapeStatus();
		}, 2500);

		return () => {
			isCancelled = true;
			clearInterval(intervalId);
		};
	}, [activeScrapeJobId, activeScrapeUrl, refetch, websites]);

	useEffect(() => {
		return () => {
			if (progressResetTimeoutRef.current) {
				clearTimeout(progressResetTimeoutRef.current);
			}
		};
	}, []);

	const resetScrapeProgress = () => {
		if (progressResetTimeoutRef.current) {
			clearTimeout(progressResetTimeoutRef.current);
		}
		progressResetTimeoutRef.current = setTimeout(() => {
			setScrapeProgress(0);
			setScrapeProgressTarget(0);
			setScrapePhase("idle");
		}, 900);
	};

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
		try {
			const urlObj = new URL(urlString);
			if (!["http:", "https:"].includes(urlObj.protocol)) {
				return false;
			}
			if (!urlObj.hostname) {
				return false;
			}
			return true;
		} catch {
			return false;
		}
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

		setActiveScrapeUrl(url.trim());
		setScrapeStartedAt(Date.now());
		setScrapeProgress(1);
		setScrapeProgressTarget(6);
		setScrapePhase("starting");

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
					setActiveScrapeUrl(null);
					setActiveScrapeJobId(null);
					setScrapeStartedAt(null);
					setHasContinueDelayElapsed(false);
					setScrapeProgress(0);
					setScrapeProgressTarget(0);
					setScrapePhase("idle");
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
			<div className="w-full flex-1 min-h-[200px] flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] border dark:border-[#2A2A2A]  px-[30px] pb-[30px] rounded-[5px]">
				<SidebarToggle />
				<div className="mx-auto pt-[30px]">
					<div className="flex items-end justify-between gap-4 mb-6">
						<div>
							<h1 className="!text-[36px] !font-normal dark:text-white text-[#202224]">Data Sources</h1>
							<p className="dark:text-white/60 text-base !mb-0">Manage your scraped websites and uploaded documents</p>
						</div>
					</div>
				</div>

				<div className="w-full  min-h-full flex flex-col gap-6  ">
					<div className="w-full mx-auto bg-white dark:bg-[#0A0A0A] rounded-2xl">
						<form onSubmit={handleScrape} className=" flex items-end w-full gap-2 justify-between">
							<div className="w-full">
								<div className="space-y-2 mt-3">
									<label htmlFor="scrape-url" className="text-[16px] font-medium leading-6 mb-2 inline-block">
										Your website
									</label>
									<div className="relative">
										<Input
											id="scrape-url"
											type="url"
											variant="auth"
											placeholder="www.yourwebsite.com"
											value={mode === "wizard" && wizardLockedUrl ? wizardLockedUrl : url}
											onChange={(e) => setUrl(e.target.value)}
											disabled={isPending || isUrlLocked}
											className="h-12 bg-white dark:bg-[#121212] shadow-[0px] !pl-6 rounded-[10px] !ml-0 border dark:border-[#484848] text-[#222222] dark:text-white focus:shadow-[0px]"
										/>
									</div>
								</div>
							</div>

							<div>
								<Button
									type="submit"
									disabled={isPending || isUrlLocked}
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
						{(isScraping || scrapeProgress > 0) && (
							<div className="mt-4 rounded-[5px]  dark:bg-VariantBlack p-3">
								<div className="mb-2 flex items-center justify-between text-sm font-medium dark:text-white">
									<span>{getScrapePhaseLabel(scrapePhase)}</span>
									<span>{Math.round(scrapeProgress)}%</span>
								</div>
								<div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-900">
									<div
										className="h-full rounded-full bg-gradient-to-r from-[#6B0CDE] to-[#F74945] transition-all duration-500 ease-out"
										style={{ width: `${scrapeProgress}%` }}
									/>
								</div>
							</div>
						)}
						{activeSyncJob && activeSyncStatus && (
							<div className="mt-4 rounded-[10px] border border-[#FB9C87]/30 bg-[#FB9C87]/8 p-4 dark:border-[#FB9C87]/40 dark:bg-[#1A0F0B]">
								<div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
									<div className="min-w-0">
										<div className="flex items-center gap-2">
											<Loader2 className="h-4 w-4 animate-spin text-[#FB9C87]" />
											<p className="mb-0 text-sm font-medium text-white">Website syncing in progress</p>
										</div>
										<p className="mt-2 mb-0 break-all text-sm text-white/75">{activeSyncJob.url}</p>
										<p className="mt-2 mb-0 text-xs text-white/65">{getScrapePhaseLabel(activeSyncStatus.phase)}</p>
									</div>
								</div>
							</div>
						)}
						{mode === "wizard" && pendingWebsiteUrl && (
							<p className="mt-3 text-xs text-[#FB9C87]">
								Website training continues in the background. You can move to the next step after a few seconds.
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
													<FileText className="h-4 w-4 text-pink-400 flex-shrink-0" />
													<span className="text-sm text-pink-400 truncate">{file.name}</span>
													<span className="text-xs text-pink-400 flex-shrink-0">
														({(file.size / 1024).toFixed(1)} KB)
													</span>
												</div>
												<button
													onClick={() => handleRemoveFile(index)}
													className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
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
												<FileText className="h-4 w-4 flex-shrink-0 text-green-600" />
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
