"use client";

import UploadDropzone from "@/components/Atoms/UploadDropzone/UploadDropzone";
import { type ScrapePhase, type ScrapeStatusSnapshot } from "@/components/Molecules/Dashboard/scrapePhase";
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
import { getDocumentLimitCopy, getDocumentPlanLimit, normalizeDocumentPlanType } from "@/lib/documentPlanLimits";
import {
	DOCUMENT_UPLOAD_ACCEPT,
	splitSupportedDocumentFiles,
	UNSUPPORTED_DOCUMENT_TYPE_MESSAGE,
} from "@/lib/documentUpload";
import { areEquivalentWebsiteRootUrls, isValidHttpUrl, normalizeHttpUrl } from "@/lib/inputSecurity";
import { getActiveScrapeSessionJob } from "@/lib/scrapeSessionState";
import { useAuth } from "@/providers/AuthProvider";
import {
	type ScrapeJob,
	useDeleteAllSources,
	useDeletePage,
	useDeleteSource,
	useFetchSources,
	useRetrainWebsite,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { ChevronDown, ChevronRight, FileText, Globe, Loader2, RefreshCw, Trash2, Upload, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { IMAGE_URLS } from "@/constants/images.constants";

interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
	onScrapeStatusChange?: (status: ScrapeStatusSnapshot) => void;
}

const ANIMATION_DURATION_MS = 15000;
const MAX_SCRAPE_POLLING_ATTEMPTS = 300;
const DELETE_JOB_MODES = new Set<ScrapeJob["mode"]>(["delete_source", "delete_page", "delete_all"]);
const SCRAPE_JOB_MODES = new Set<ScrapeJob["mode"]>(["scrape", "retrain"]);

const isDeleteJobMode = (mode?: ScrapeJob["mode"]) => DELETE_JOB_MODES.has(mode);
const isScrapeJobMode = (mode?: ScrapeJob["mode"]) => SCRAPE_JOB_MODES.has(mode);

const TRAINING_MESSAGES = [
	{ label: "Starting scraper...", sub: "Connecting to your website" },
	{ label: "Crawling website pages...", sub: "Discovering and reading all your content" },
	{ label: "Training and indexing content...", sub: "Building your AI knowledge base" },
	{ label: "Almost there...", sub: "Optimizing your agent for best results" },
	{ label: "Finalizing...", sub: "Your AI agent is almost ready!" },
];

const WEBSITE_PAGE_LIMITS = {
	free: 15,
	basic: 30,
	standard: 100,
	enterprise: null,
} as const;

export default function Step1DataCollection({
	onNext,
	mode = "wizard",
	onScrapeStatusChange,
}: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const [expandedWebsites, setExpandedWebsites] = useState<Set<string>>(new Set());
	const [retrainingUrl, setRetrainingUrl] = useState<string | null>(null);
	const [pendingWebsiteUrl, setPendingWebsiteUrl] = useState<string | null>(null);
	const [hasPendingDocumentTraining, setHasPendingDocumentTraining] = useState(false);
	const [deletingWebsiteUrl, setDeletingWebsiteUrl] = useState<string | null>(null);
	const [deletingPageUrl, setDeletingPageUrl] = useState<string | null>(null);
	const [scrapeProgress, setScrapeProgress] = useState(0);
	const [scrapeProgressTarget, setScrapeProgressTarget] = useState(0);
	const [scrapePhase, setScrapePhase] = useState<ScrapePhase>("idle");
	const [isScrapeConfirmOpen, setIsScrapeConfirmOpen] = useState(false);
	const [pendingScrapeUrl, setPendingScrapeUrl] = useState<string | null>(null);
	const [sessionScrapeJob, setSessionScrapeJob] = useState<ScrapeJob | null>(() => getActiveScrapeSessionJob());
	const fileInputRef = useRef<HTMLInputElement>(null);
	const progressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const onNextRef = useRef(onNext);
	const hasAutoAdvancedRef = useRef(false);
	const animationStartedAtRef = useRef<number | null>(null);
	useEffect(() => {
		onNextRef.current = onNext;
	}, [onNext]);
	const [isAnimating, setIsAnimating] = useState(false);
	const [animationProgress, setAnimationProgress] = useState(0);
	const [animationMessageIndex, setAnimationMessageIndex] = useState(0);
	const [displayedMessageIndex, setDisplayedMessageIndex] = useState(0);
	const [isTextVisible, setIsTextVisible] = useState(true);

	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const { mutateAsync: deleteSourceAsync, isPending: isDeletingSource } = useDeleteSource();
	const { mutateAsync: deletePageAsync, isPending: isDeletingPage } = useDeletePage();
	const { isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: retrainWebsiteMutation, isPending: isRetreining } = useRetrainWebsite();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();

	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const sortedDocuments = useMemo(
		() => documents.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[documents],
	);
	const planType = normalizeDocumentPlanType(sourcesData?.documentUsage?.planType ?? user?.plan_type);
	const websitePageLimit = sourcesData?.scraperUsage?.pagesLimit ?? WEBSITE_PAGE_LIMITS[planType];
	const uploadedDocumentsCount = sourcesData?.documentUsage?.documentsUsed ?? documents.length;
	const documentLimit = sourcesData?.documentUsage?.documentsLimit ?? getDocumentPlanLimit(planType);
	const documentsRemaining = documentLimit === null ? null : Math.max(0, documentLimit - uploadedDocumentsCount);
	const isDocumentLimitReached = documentLimit !== null && documentsRemaining === 0;
	const planLabel = planType.charAt(0).toUpperCase() + planType.slice(1);
	const websiteTrainingSummary =
		websitePageLimit === null
			? `We'll start training your website on the ${planLabel} plan. You can review and manage all trained pages from the dashboard after training.`
			: `We'll train up to ${websitePageLimit} website page${websitePageLimit === 1 ? "" : "s"} on your ${planLabel} plan. You can review and manage all trained pages from the dashboard after training.`;
	const normalizedSessionScrapeJob =
		sessionScrapeJob && !sessionScrapeJob.mode
			? ({
					...sessionScrapeJob,
					mode: "scrape",
				} satisfies ScrapeJob)
			: sessionScrapeJob;
	const latestScrapeJob = normalizedSessionScrapeJob ?? sourcesData?.scrapeJob ?? null;
	const latestScrapeMode = latestScrapeJob?.mode;
	const jobWebsite =
		latestScrapeJob && latestScrapeJob.url && isScrapeJobMode(latestScrapeMode)
			? websites.find((w) => areEquivalentWebsiteRootUrls(w.rootUrl, latestScrapeJob.url))
			: null;
	const hasMaterializedPages = Boolean(jobWebsite && (jobWebsite.pages?.length || jobWebsite.totalChunks));
	const isBackgroundScrapeRunning =
		!!latestScrapeJob &&
		isScrapeJobMode(latestScrapeMode) &&
		(["pending", "in_progress"].includes(latestScrapeJob.status || "") ||
			(latestScrapeJob.status === "completed" && !hasMaterializedPages));

	// Wizard mode: derive locked URL from first scraped website
	const lockedUrl = mode === "wizard" ? (pendingWebsiteUrl ?? websites[0]?.rootUrl ?? null) : null;
	const isUrlLocked = mode === "wizard" && !!lockedUrl;
	const isTrainingDone = mode === "wizard" && websites.length > 0 && !isBackgroundScrapeRunning;

	const validateUrl = (urlString: string): boolean => {
		try {
			const normalized = normalizeHttpUrl(urlString.trim());
			return isValidHttpUrl(normalized);
		} catch {
			return false;
		}
	};

	useEffect(() => {
		if (!isScrapingWeb) {
			return;
		}

		setScrapePhase("starting");
		setScrapeProgress((prev) => (prev > 0 ? prev : 1));
		setScrapeProgressTarget((prev) => Math.max(prev, 6));
	}, [isScrapingWeb]);

	useEffect(() => {
		if (!latestScrapeJob || mode !== "wizard" || !isScrapeJobMode(latestScrapeJob.mode)) {
			return;
		}

		if (latestScrapeJob.url) {
			setPendingWebsiteUrl((prev) => prev ?? latestScrapeJob.url);
		}
	}, [latestScrapeJob, mode, websites]);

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
		const timeout = progressResetTimeoutRef.current;
		return () => {
			if (timeout) {
				clearTimeout(timeout);
			}
		};
	}, []);

	useEffect(() => {
		onScrapeStatusChange?.({
			phase: scrapePhase,
			progress: scrapeProgress,
			isScraping: isScrapingWeb || isBackgroundScrapeRunning,
			isTrainingDone,
		});
	}, [isBackgroundScrapeRunning, isScrapingWeb, isTrainingDone, onScrapeStatusChange, scrapePhase, scrapeProgress]);

	useEffect(() => {
		if (mode !== "wizard") {
			return;
		}

		if (
			pendingWebsiteUrl &&
			!isBackgroundScrapeRunning &&
			websites.some((website) => areEquivalentWebsiteRootUrls(website.rootUrl, pendingWebsiteUrl))
		) {
			setPendingWebsiteUrl(null);
		}

		if (hasPendingDocumentTraining && documents.length > 0) {
			setHasPendingDocumentTraining(false);
		}
	}, [documents.length, hasPendingDocumentTraining, isBackgroundScrapeRunning, mode, pendingWebsiteUrl, websites]);

	useEffect(() => {
		if (!isAnimating) return;

		const startTime = animationStartedAtRef.current ?? Date.now();
		animationStartedAtRef.current = startTime;

		const tick = () => {
			const elapsed = Date.now() - startTime;
			const clamped = Math.min(elapsed / ANIMATION_DURATION_MS, 1);

			setAnimationProgress(clamped * 100);
			setAnimationMessageIndex(Math.min(Math.floor(clamped * TRAINING_MESSAGES.length), TRAINING_MESSAGES.length - 1));

			if (clamped >= 1 && !hasAutoAdvancedRef.current) {
				hasAutoAdvancedRef.current = true;
				setTimeout(() => {
					onNextRef.current?.();
				}, 450);
			}
		};

		tick();
		const interval = setInterval(tick, 50);
		return () => clearInterval(interval);
	}, [isAnimating]); // onNext is accessed via ref — prevents progress reset on parent re-renders

	useEffect(() => {
		if (animationMessageIndex === displayedMessageIndex) return;
		setIsTextVisible(false);
		const t = setTimeout(() => {
			setDisplayedMessageIndex(animationMessageIndex);
			setIsTextVisible(true);
		}, 350);
		return () => clearTimeout(t);
	}, [animationMessageIndex, displayedMessageIndex]);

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

	const waitForDeleteCompletion = async (jobId: string | undefined, matches: (data: typeof sourcesData) => boolean) => {
		if (!jobId) {
			return waitForSourcesConsistency(matches);
		}

		for (let attempt = 0; attempt < MAX_SCRAPE_POLLING_ATTEMPTS; attempt += 1) {
			const result = await refetch();
			if (result.error) {
				const status = getErrorStatus(result.error);
				if (status === 429) {
					return false;
				}
				throw result.error instanceof Error ? result.error : new Error("Failed to refresh delete status");
			}

			if (matches(result.data)) {
				return true;
			}

			const currentJob = result.data?.scrapeJob;
			if (currentJob?.jobId === jobId && currentJob.status === "failed") {
				throw new Error(currentJob.error || "Delete failed");
			}

			await new Promise((resolve) => setTimeout(resolve, 1000));
		}

		return false;
	};

	const startScrape = (trainingUrl: string) => {
		setIsScrapeConfirmOpen(false);
		setPendingScrapeUrl(null);
		setScrapeProgress(1);
		setScrapeProgressTarget(6);
		setScrapePhase("starting");
		hasAutoAdvancedRef.current = false;
		animationStartedAtRef.current = Date.now();
		setPendingWebsiteUrl(trainingUrl);
		setSessionScrapeJob({
			jobId: "session-pending",
			url: trainingUrl,
			mode: "scrape",
			status: "in_progress",
			progress: {
				totalPages: 0,
				scrapedPages: 0,
				storedPages: 0,
			},
			startedAt: new Date().toISOString(),
		});

		scrapeWebsite(
			{ url: trainingUrl },
			{
				onSuccess: (response) => {
					const normalizedUrl = trainingUrl;
					setPendingWebsiteUrl(normalizedUrl);
					setSessionScrapeJob(
						response.data?.job
							? {
									...response.data.job,
									mode: response.data.job.mode ?? "scrape",
								}
							: null,
					);
					if (mode === "wizard") {
						setUrl(normalizedUrl);
					} else {
						setUrl("");
					}
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
					setSessionScrapeJob(null);
					setPendingWebsiteUrl(null);
					setScrapeProgress(0);
					setScrapeProgressTarget(0);
					setScrapePhase("idle");
					setIsAnimating(false);
					hasAutoAdvancedRef.current = false;
					animationStartedAtRef.current = null;
				},
			},
		);
	};

	const handleScrape = async (e: React.FormEvent) => {
		e.preventDefault();

		const trimmed = url.trim();
		if (!trimmed) {
			toast.error("Please enter a URL");
			return;
		}
		if (!validateUrl(trimmed)) {
			toast.error("Please enter a valid URL (e.g., https://example.com)");
			return;
		}
		const normalizedUrl = normalizeHttpUrl(trimmed);

		if (mode === "wizard") {
			// Fire scraping in background immediately, then show animation
			startScrape(normalizedUrl);
			setAnimationProgress(0);
			setAnimationMessageIndex(0);
			setDisplayedMessageIndex(0);
			setIsAnimating(true);
			return;
		}

		setPendingScrapeUrl(normalizedUrl);
		setIsScrapeConfirmOpen(true);
	};

	const handleDeleteWebsite = async (rootUrl: string) => {
		setDeletingWebsiteUrl(rootUrl);
		try {
			const response = await deleteSourceAsync(rootUrl);
			toast.success(response.message || "Website deletion started");
			const isDeleted = await waitForDeleteCompletion(response.data?.job?.jobId, (data) => {
				const currentWebsites = data?.websites || [];
				return !currentWebsites.some((website) => normalizeHttpUrl(website.rootUrl) === normalizeHttpUrl(rootUrl));
			});
			if (isDeleted) {
				toast.success("Website deleted successfully");
			} else {
				toast.success("Website deletion is still running in the background.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to delete website");
		} finally {
			setDeletingWebsiteUrl(null);
		}
	};

	const handleDeletePage = async (pageUrl: string) => {
		setDeletingPageUrl(pageUrl);
		try {
			const response = await deletePageAsync(pageUrl);
			toast.success(response.message || "Page deletion started");
			const isDeleted = await waitForDeleteCompletion(response.data?.job?.jobId, (data) => {
				const currentWebsites = data?.websites || [];
				return !currentWebsites.some((website) =>
					website.pages?.some((page) => normalizeHttpUrl(page.url) === normalizeHttpUrl(pageUrl)),
				);
			});
			if (isDeleted) {
				toast.success("Page deleted successfully");
			} else {
				toast.success("Page deletion is still running in the background.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to delete page");
		} finally {
			setDeletingPageUrl(null);
		}
	};

	const handleRetrain = (rootUrl: string) => {
		setRetrainingUrl(rootUrl);
		retrainWebsiteMutation(rootUrl, {
			onSuccess: () => {
				toast.success("Website retrained successfully!");
				setRetrainingUrl(null);
			},
			onError: (error) => {
				toast.error(error.message || "Failed to retrain website");
				setRetrainingUrl(null);
			},
		});
	};

	const handleDeleteDocument = async (docUrl: string) => {
		try {
			const response = await deleteSourceAsync(docUrl);
			toast.success(response.message || "Document deletion started");
			const isDeleted = await waitForDeleteCompletion(response.data?.job?.jobId, (data) => {
				const currentDocuments = data?.documents || [];
				return !currentDocuments.some((document) => document.url === docUrl);
			});
			if (isDeleted) {
				toast.success("Document deleted successfully");
			} else {
				toast.success("Document deletion is still running in the background.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to delete document");
		}
	};

	const toggleWebsite = (rootUrl: string) => {
		setExpandedWebsites((prev) => {
			const next = new Set(prev);
			if (next.has(rootUrl)) {
				next.delete(rootUrl);
			} else {
				next.add(rootUrl);
			}
			return next;
		});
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

	const handleFilesSelected = (files: File[]) => {
		addFilesWithinLimit(files);
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || []);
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
				const successCount = response?.data?.successCount ?? selectedFiles.length;
				const limitExceededCount = response?.data?.results?.filter((result) => result.limitExceeded).length ?? 0;
				const expectedDocumentUrls = (response?.data?.results || [])
					.filter((result) => result.success)
					.map((result) => `document://${result.filename}`);

				if (limitExceededCount > 0) {
					toast.error(
						response?.data?.upgradeMessage || response?.message || "Document limit reached. Upgrade to continue.",
					);
				} else if (successCount > 0) {
					toast.success(response?.message || `${successCount} document(s) uploaded successfully!`);
				} else {
					toast.error(response?.message || "No documents were uploaded");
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

				setSelectedFiles([]);
				if (fileInputRef.current) fileInputRef.current.value = "";
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isPending =
		isScrapingWeb ||
		!!(
			latestScrapeJob &&
			isDeleteJobMode(latestScrapeMode) &&
			["pending", "in_progress"].includes(latestScrapeJob.status || "")
		) ||
		isDeletingSource ||
		isDeletingAll ||
		isUploading ||
		isRetreining ||
		isDeletingPage;

	if (isLoadingSources) {
		return (
			<div className="w-full flex-1 min-h-50 flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	// ── Wizard mode: simplified focused UI ────────────────────────────────────
	if (mode === "wizard") {
		if (isAnimating) {
			return (
				<div
					className="fixed inset-0 z-50 flex flex-col bg-no-repeat bg-cover bg-center overflow-hidden"
					style={{ backgroundImage: `url(${IMAGE_URLS.STEP_BG})` }}
				>
					{/* Content */}
					<div className="relative z-10 flex flex-col items-center justify-center flex-1 px-8">
						{/* Static label */}
						<p className="text-black text-sm font-semibold tracking-[0.2em] uppercase mb-16 text-center">
							Training your AI agent
						</p>

						{/* Single big cycling message */}
						<div className="h-28 flex items-center justify-center mb-16">
							<h2
								className="bg-clip-text text-transparent bg-linear-to-r from-[#7B09F8] to-[#F3464B] text-5xl md:text-6xl font-bold text-center leading-tight"
								style={{ opacity: isTextVisible ? 1 : 0, transition: "opacity 0.35s ease" }}
							>
								{TRAINING_MESSAGES[displayedMessageIndex].label}
							</h2>
						</div>

						{/* Progress bar */}
						<div className="w-full max-w-md">
							<div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
								<div
									className="h-full rounded-full"
									style={{
										width: `${animationProgress}%`,
										background: "linear-gradient(90deg, #7908fb, #bd23a1, #fe4d3a)",
										transition: "width 0.08s linear",
									}}
								/>
							</div>
							<p
								className="text-black text-xs mt-5 text-center tracking-wide"
								style={{ opacity: isTextVisible ? 1 : 0, transition: "opacity 0.35s ease" }}
							>
								{TRAINING_MESSAGES[displayedMessageIndex].sub}
							</p>
						</div>
					</div>
				</div>
			);
		}

		// Simple URL form (wizard, pre-submit)
		return (
			<div className="w-full flex-1 min-h-full flex flex-col gap-4 pb-6">
				<form onSubmit={handleScrape} noValidate className="w-full">
					<div className="flex md:flex-row flex-col items-start w-full gap-2 justify-between">
						<div className="w-full">
							<Input
								type="text"
								placeholder="https://www.yourwebsite.com"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								disabled={isScrapingWeb}
								className="h-11 pl-5 rounded-full border border-gray-medium focus:shadow-[0px] placeholder:text-black/60 text-black"
							/>
						</div>
						<Button type="submit" variant="default" disabled={isScrapingWeb} className="h-11 md:min-w-[194px]">
							{isScrapingWeb ? (
								<>
									<Loader2 className="mr-2 h-5 w-5 animate-spin" />
									Starting...
								</>
							) : (
								<>Train your Agent</>
							)}
						</Button>
					</div>
				</form>
			</div>
		);
	}

	return (
		<div className="w-full flex-1 min-h-full flex flex-col gap-6 pb-6">
			<Dialog
				open={isScrapeConfirmOpen}
				onOpenChange={(open) => {
					setIsScrapeConfirmOpen(open);
					if (!open) {
						setPendingScrapeUrl(null);
					}
				}}
			>
				<DialogContent showCloseButton={false} className="border border-border-gray bg-black text-white sm:max-w-xl">
					<DialogHeader className="space-y-3 text-left">
						<DialogTitle className="text-xl font-semibold text-white">Start website training?</DialogTitle>
						<DialogDescription className="text-sm leading-6 text-gray-medium">
							{websiteTrainingSummary}
						</DialogDescription>
					</DialogHeader>

					<div className="rounded-xl border border-border-gray bg-white/5 p-4">
						<p className="text-xs uppercase tracking-[0.18em] text-[#FB9C87]">Website URL</p>
						<p className="mt-2 break-all text-sm text-white">{pendingScrapeUrl}</p>
					</div>

					<DialogFooter className="gap-3 sm:justify-end">
						<Button
							type="button"
							variant="step_button"
							onClick={() => pendingScrapeUrl && startScrape(pendingScrapeUrl)}
							className="h-11 px-5"
						>
							OK, start training
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Web Scraper Input */}
			<form onSubmit={handleScrape} noValidate className="w-full">
				<div className="flex md:flex-row flex-col items-start w-full gap-2 justify-between">
					<div className="w-full">
						<Input
							id="scrape-url"
							type="text"
							variant="auth"
							placeholder="https://www.yourwebsite.com"
							value={url}
							onChange={(e) => setUrl(e.target.value)}
							disabled={isPending || isUrlLocked}
							className="h-11 border border-gray-medium placeholder:text-gray-medium/40 text-white"
						/>
					</div>
					<Button
						type="submit"
						variant="default"
						disabled={isPending || isUrlLocked}
						className={`h-11 md:min-w-[194px] ${isUrlLocked ? "bg-green-600 hover:bg-green-600" : ""}`}
					>
						{isScrapingWeb || isBackgroundScrapeRunning ? (
							<>
								<Loader2 className="mr-2 h-5 w-5 animate-spin" />
								Training...
							</>
						) : isUrlLocked ? (
							<span className="text-white">Training Done</span>
						) : (
							<>Train your Agent</>
						)}
					</Button>
				</div>
			</form>

			{/* {(!isScrapingWeb || scrapeProgress > 0) && (
				<div className="rounded-xl  p-3">
					<div className="mb-2 flex items-center justify-between text-xs font-medium text-gray-medium">
						<span>{getScrapePhaseLabel(scrapePhase)}</span>
						<span>{Math.round(scrapeProgress)}%</span>
					</div>
					<div className="h-2 w-full overflow-hidden rounded-full bg-black">
						<div
							className="h-full rounded-full bg-linear-to-r from-[#6B0CDE] to-[#F74945] transition-all duration-500 ease-out"
							style={{ width: `${scrapeProgress}%` }}
						/>
					</div>
				</div>
			)} */}

			{/* Scraped Websites List — standalone only */}
			{mode === "standalone" && websites.length > 0 && (
				<div className="space-y-3">
					<h2 className="text-[16px] font-medium">Scraped Websites ({websites.length})</h2>
					{websites.map((website) => {
						const isExpanded = expandedWebsites.has(website.rootUrl);
						const isThisRetraining = retrainingUrl === website.rootUrl;
						const isThisDeleting = deletingWebsiteUrl === website.rootUrl;

						return (
							<div
								key={website.rootUrl}
								className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
							>
								{/* Website header row */}
								<div className="flex items-center gap-3 p-4">
									<button
										onClick={() => toggleWebsite(website.rootUrl)}
										className="flex items-center gap-2 flex-1 min-w-0 text-left"
									>
										{isExpanded ? (
											<ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />
										) : (
											<ChevronRight className="h-4 w-4 text-gray-400 shrink-0" />
										)}
										<Globe className="h-4 w-4 text-blue-500 shrink-0" />
										<span className="text-sm font-medium text-gray-800 truncate">{website.rootUrl}</span>
									</button>

									<span className="text-xs text-gray-500 shrink-0 ml-2">
										{website.pages.length} page{website.pages.length !== 1 ? "s" : ""}
									</span>

									{/* Retrain button */}
									<Button
										variant="outline"
										size="sm"
										className="h-8 text-xs shrink-0"
										disabled={isPending}
										onClick={() => handleRetrain(website.rootUrl)}
									>
										{isThisRetraining ? (
											<Loader2 className="h-3.5 w-3.5 animate-spin" />
										) : (
											<RefreshCw className="h-3.5 w-3.5" />
										)}
										<span className="ml-1">{isThisRetraining ? "Retraining..." : "Retrain"}</span>
									</Button>

									{/* Delete website button */}
									<Button
										variant="ghost"
										size="sm"
										className="h-8 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 shrink-0"
										disabled={isPending}
										onClick={() => handleDeleteWebsite(website.rootUrl)}
									>
										{isThisDeleting ? (
											<Loader2 className="h-3.5 w-3.5 animate-spin" />
										) : (
											<Trash2 className="h-3.5 w-3.5" />
										)}
										<span className="ml-1">{isThisDeleting ? "Deleting..." : "Delete"}</span>
									</Button>
								</div>

								{/* Expanded pages list */}
								{isExpanded && website.pages.length > 0 && (
									<div className="border-t border-gray-100 divide-y divide-gray-50">
										{website.pages.map((page) => {
											const isThisPageDeleting = deletingPageUrl === page.url;

											return (
												<div
													key={page.url}
													className="flex items-center gap-3 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 transition-colors"
												>
													<span className="w-4" />
													<Globe className="h-3.5 w-3.5 text-gray-400 shrink-0" />
													<span className="text-xs text-gray-600 truncate flex-1 min-w-0" title={page.url}>
														{page.url}
													</span>
													<button
														onClick={() => handleDeletePage(page.url)}
														disabled={isPending}
														className="p-1 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors shrink-0 disabled:opacity-50"
														title="Delete this page"
													>
														{isThisPageDeleting ? (
															<Loader2 className="h-3.5 w-3.5 animate-spin" />
														) : (
															<X className="h-3.5 w-3.5" />
														)}
													</button>
												</div>
											);
										})}
									</div>
								)}
							</div>
						);
					})}
				</div>
			)}

			{/* Document Upload Section */}
			<div className="mt-0">
				<UploadDropzone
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

				<div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
					<div className="space-y-1">
						<p className="text-sm text-gray-medium">
							{selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No files selected"}
						</p>
						<p className="text-xs text-gray-medium">
							{documentsRemaining === null
								? `${planType.charAt(0).toUpperCase() + planType.slice(1)} plan: ${getDocumentLimitCopy(documentLimit)}`
								: `${uploadedDocumentsCount}/${documentLimit} uploaded, ${documentsRemaining} remaining on ${planType} plan`}
						</p>
						{isDocumentLimitReached && (
							<p className="text-xs text-[#FB9C87]">
								Document limit reached. Delete an uploaded document or upgrade to add more.
							</p>
						)}
					</div>
					<Button
						onClick={handleUploadDocuments}
						disabled={isPending || selectedFiles.length === 0}
						variant={"step_button"}
						className="cursor-pointer !px-4"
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
					<div className="bg-black rounded-lg p-4 border border-border-gray">
						<p className="text-sm font-medium text-white mb-3">Selected Files ({selectedFiles.length}):</p>
						<div className="space-y-2 max-h-60 overflow-y-auto">
							{selectedFiles.map((file, index) => (
								<div
									key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
									className="flex items-center justify-between bg-black/5 p-3 rounded-lg border border-gray-medium/70"
								>
									<div className="flex items-center gap-3 flex-1 min-w-0">
										<FileText className="h-4 w-4 text-white shrink-0" />
										<span className="text-sm text-white truncate">{file.name}</span>
										<span className="text-xs text-white shrink-0">({(file.size / 1024).toFixed(1)} KB)</span>
									</div>
									<button
										onClick={() => handleRemoveFile(index)}
										className="ml-2 p-1 hover:bg-gray-100 rounded transition-colors shrink-0"
										disabled={isPending}
									>
										<X className="h-4 w-4 text-white hover:text-black cursor-pointer" />
									</button>
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			{/* Trained Documents List */}
			{sortedDocuments.length > 0 && (
				<div className="space-y-3">
					<h2 className="text-[16px] font-medium">Uploaded Documents ({sortedDocuments.length})</h2>
					<div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
						{sortedDocuments.map((doc) => (
							<div
								key={doc.url}
								className="flex items-center justify-between bg-white p-3 rounded-xl border border-gray-200 shadow-sm"
							>
								<div className="flex items-center gap-3 flex-1 min-w-0">
									<FileText className="h-4 w-4 text-blue-500 shrink-0" />
									<span className="text-sm text-gray-700 truncate">{doc.title}</span>
								</div>
								<button
									onClick={() => handleDeleteDocument(doc.url)}
									disabled={isPending}
									className="ml-3 p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors shrink-0 disabled:opacity-50"
									title="Delete document"
								>
									<Trash2 className="h-4 w-4" />
								</button>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
