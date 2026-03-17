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
import { useAuth } from "@/providers/AuthProvider";
import {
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

interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
	onScrapeStatusChange?: (status: ScrapeStatusSnapshot) => void;
}

const MIN_WIZARD_SCRAPE_WAIT_MS = 4000;

const ANIMATION_DURATION_MS = 9500;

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
	const [activeScrapeJobId, setActiveScrapeJobId] = useState<string | null>(null);
	const [scrapeStartedAt, setScrapeStartedAt] = useState<number | null>(null);
	const [hasContinueDelayElapsed, setHasContinueDelayElapsed] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);
	const progressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const [isAnimating, setIsAnimating] = useState(false);
	const [animationProgress, setAnimationProgress] = useState(0);
	const [animationMessageIndex, setAnimationMessageIndex] = useState(0);

	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const { mutate: deleteSource, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deletePageMutation, isPending: isDeletingPage } = useDeletePage();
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
	const websitePagesUsed =
		sourcesData?.scraperUsage?.pagesUsed ?? websites.reduce((sum, website) => sum + website.pages.length, 0);
	const websitePagesRemaining = websitePageLimit === null ? null : Math.max(0, websitePageLimit - websitePagesUsed);
	const uploadedDocumentsCount = sourcesData?.documentUsage?.documentsUsed ?? documents.length;
	const documentLimit = sourcesData?.documentUsage?.documentsLimit ?? getDocumentPlanLimit(planType);
	const documentsRemaining = documentLimit === null ? null : Math.max(0, documentLimit - uploadedDocumentsCount);
	const isDocumentLimitReached = documentLimit !== null && documentsRemaining === 0;
	const planLabel = planType.charAt(0).toUpperCase() + planType.slice(1);
	const websiteTrainingSummary =
		websitePageLimit === null
			? `We'll start training your website on the ${planLabel} plan. You can review and manage all trained pages from the dashboard after training.`
			: `We'll train up to ${websitePageLimit} website page${websitePageLimit === 1 ? "" : "s"} on your ${planLabel} plan. You can review and manage all trained pages from the dashboard after training.`;
	const latestScrapeJob = sourcesData?.scrapeJob ?? null;
	const isBackgroundScrapeRunning =
		!!latestScrapeJob && ["pending", "in_progress"].includes(latestScrapeJob.status || "");
	const hasWaitingPeriodElapsed = websites.length > 0 || hasContinueDelayElapsed;

	// Wizard mode: derive locked URL from first scraped website
	const lockedUrl = mode === "wizard" ? (pendingWebsiteUrl ?? websites[0]?.rootUrl ?? null) : null;
	const hasWebsiteTraining = mode === "wizard" && (websites.length > 0 || !!pendingWebsiteUrl);
	const isUrlLocked = mode === "wizard" && !!lockedUrl;
	const isTrainingDone = mode === "wizard" && websites.length > 0;
	const isNavigationBlocked = isDeletingSource || isDeletingAll || isUploading || isDeletingPage;
	const canProceed =
		mode === "wizard" &&
		(websites.length > 0 || (!!pendingWebsiteUrl && hasWaitingPeriodElapsed)) &&
		!isNavigationBlocked;

	const validateUrl = (urlString: string): boolean => {
		try {
			const urlObj = new URL(urlString);
			return ["http:", "https:"].includes(urlObj.protocol) && !!urlObj.hostname;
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
		return () => {
			if (progressResetTimeoutRef.current) {
				clearTimeout(progressResetTimeoutRef.current);
			}
		};
	}, []);

	useEffect(() => {
		onScrapeStatusChange?.({
			phase: scrapePhase,
			progress: scrapeProgress,
			isScraping: isScrapingWeb || !!activeScrapeJobId,
			isTrainingDone,
		});
	}, [activeScrapeJobId, isScrapingWeb, isTrainingDone, onScrapeStatusChange, scrapePhase, scrapeProgress]);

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
		if (!isAnimating) return;
		const startTime = Date.now();
		const interval = setInterval(() => {
			const elapsed = Date.now() - startTime;
			const progress = Math.min((elapsed / ANIMATION_DURATION_MS) * 100, 100);
			setAnimationProgress(progress);
			setAnimationMessageIndex(
				Math.min(
					Math.floor((elapsed / ANIMATION_DURATION_MS) * TRAINING_MESSAGES.length),
					TRAINING_MESSAGES.length - 1,
				),
			);
			if (elapsed >= ANIMATION_DURATION_MS) {
				clearInterval(interval);
				onNext?.();
			}
		}, 50);
		return () => clearInterval(interval);
	}, [isAnimating, onNext]);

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

	const startScrape = (trainingUrl: string) => {
		setIsScrapeConfirmOpen(false);
		setPendingScrapeUrl(null);
		setScrapeStartedAt(Date.now());
		setScrapeProgress(1);
		setScrapeProgressTarget(6);
		setScrapePhase("starting");

		scrapeWebsite(
			{ url: trainingUrl },
			{
				onSuccess: (response) => {
					const normalizedUrl = trainingUrl;
					const startedAt = response.data?.job?.startedAt ? Date.parse(response.data.job.startedAt) : Date.now();
					setPendingWebsiteUrl(normalizedUrl);
					setActiveScrapeJobId(response.data?.job?.jobId ?? null);
					setScrapeStartedAt(Number.isFinite(startedAt) ? startedAt : Date.now());
					if (mode === "wizard") {
						setUrl(normalizedUrl);
					} else {
						setUrl("");
					}
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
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

	const handleScrape = async (e: React.FormEvent) => {
		e.preventDefault();

		const normalizedUrl = url.trim();
		if (!normalizedUrl) {
			toast.error("Please enter a URL");
			return;
		}
		if (!validateUrl(normalizedUrl)) {
			toast.error("Please enter a valid URL (e.g., https://example.com)");
			return;
		}

		if (mode === "wizard") {
			// Fire scraping in background immediately, then show animation
			startScrape(normalizedUrl);
			setAnimationProgress(0);
			setAnimationMessageIndex(0);
			setIsAnimating(true);
			return;
		}

		setPendingScrapeUrl(normalizedUrl);
		setIsScrapeConfirmOpen(true);
	};

	const handleDeleteWebsite = (rootUrl: string) => {
		setDeletingWebsiteUrl(rootUrl);
		deleteSource(rootUrl, {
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
		deletePageMutation(pageUrl, {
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

	const handleDeleteDocument = (docUrl: string) => {
		deleteSource(docUrl, {
			onSuccess: () => {
				toast.success("Document deleted successfully");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete document");
			},
		});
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

	const isPending = isScrapingWeb || isDeletingSource || isDeletingAll || isUploading || isRetreining || isDeletingPage;

	if (isLoadingSources) {
		return (
			<div className="w-full flex-1 min-h-50 flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	// ── Wizard mode: simplified focused UI ────────────────────────────────────
	if (mode === "wizard") {
		const currentMessage = TRAINING_MESSAGES[animationMessageIndex];

		if (isAnimating) {
			return (
				<div className="fixed inset-0 z-50 flex flex-col bg-[#08070E] overflow-hidden">
					{/* Background glow blobs */}
					<div className="absolute inset-0 overflow-hidden pointer-events-none">
						<div
							className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-15"
							style={{ background: "radial-gradient(circle, #7908fb 0%, transparent 65%)" }}
						/>
						<div
							className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10"
							style={{ background: "radial-gradient(circle, #fe4d3a 0%, transparent 70%)" }}
						/>
					</div>

					<style
						dangerouslySetInnerHTML={{
							__html: `
					@keyframes msgFadeUp {
						0%   { opacity: 0; transform: translateY(32px); }
						100% { opacity: 1; transform: translateY(0); }
					}
					.msg-fade-up {
						animation: msgFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
					}
				`,
						}}
					/>

					{/* Content */}
					<div className="relative z-10 flex flex-col items-center justify-center flex-1 px-8">
						{/* Static label */}
						<p className="text-white/30 text-sm tracking-[0.2em] uppercase mb-16 text-center">Training your AI agent</p>

						{/* Single big cycling message */}
						<div className="h-28 flex items-center justify-center mb-16 overflow-hidden">
							<h2
								key={animationMessageIndex}
								className="msg-fade-up text-white text-5xl md:text-6xl font-bold text-center leading-tight"
							>
								{currentMessage.label}
							</h2>
						</div>

						{/* Progress bar */}
						<div className="w-full max-w-md">
							<div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
								<div
									className="h-full rounded-full transition-all duration-150"
									style={{
										width: `${animationProgress}%`,
										background: "linear-gradient(90deg, #7908fb, #bd23a1, #fe4d3a)",
									}}
								/>
							</div>
							<p className="text-white/25 text-xs mt-5 text-center tracking-wide">{currentMessage.sub}</p>
						</div>
					</div>
				</div>
			);
		}

		// Simple URL form (wizard, pre-submit)
		return (
			<div className="w-full flex-1 min-h-full flex flex-col gap-4 pb-6">
				<form onSubmit={handleScrape} className="w-full">
					<div className="flex md:flex-row flex-col items-start w-full gap-2 justify-between">
						<div className="w-full">
							<Input
								type="url"
								placeholder="https://www.yourwebsite.com"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								disabled={isScrapingWeb}
								className="h-11 border border-gray-medium placeholder:text-gray-medium/40 text-white"
							/>
						</div>
						<Button type="submit" variant="step_button" disabled={isScrapingWeb} className="h-11 md:min-w-[194px]">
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
					<p className="mt-2 text-xs text-gray-medium">
						{websitePagesRemaining === null
							? `${planLabel} plan: unlimited website pages`
							: `${websitePagesUsed}/${websitePageLimit} pages trained, ${websitePagesRemaining} remaining on ${planType} plan`}
					</p>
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
			<form onSubmit={handleScrape} className="w-full">
				<div className="flex md:flex-row flex-col items-start w-full gap-2 justify-between">
					<div className="w-full">
						<Input
							id="scrape-url"
							type="url"
							variant="auth"
							placeholder="https://www.yourwebsite.com"
							value={mode === "wizard" && isUrlLocked ? lockedUrl! : url}
							onChange={(e) => setUrl(e.target.value)}
							disabled={isPending || isUrlLocked}
							className="h-11 border border-gray-medium placeholder:text-gray-medium/40 text-white"
						/>
					</div>
					<Button
						type="submit"
						variant="step_button"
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
				<p className="mt-2 text-xs text-gray-medium">
					{websitePagesRemaining === null
						? `${planLabel} plan: unlimited website pages`
						: `${websitePagesUsed}/${websitePageLimit} pages trained, ${websitePagesRemaining} remaining on ${planType} plan`}
				</p>
				{mode === "wizard" && pendingWebsiteUrl && (
					<p className="mt-2 text-xs text-[#FB9C87]">
						Website training continues in the background. You can move to the next step after a few seconds.
					</p>
				)}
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
			<div className="flex justify-end border-t border-border-gray pt-4">
				{/* Next Button — wizard only */}
				{mode === "wizard" && onNext && (
					<div className="flex w-full justify-end">
						<Button onClick={onNext} disabled={!canProceed} className="w-full md:w-[50%]" variant={"next_step_button"}>
							<span className="z-30 relative">
								{canProceed ? (
									<>Next: Customize Widget</>
								) : pendingWebsiteUrl ? (
									"Preparing training..."
								) : (
									"Complete training to continue"
								)}
							</span>
						</Button>
					</div>
				)}
			</div>
		</div>
	);
}
