"use client";

import UploadDropzone2 from "@/components/Atoms/UploadDropzone/UploadDropzone2";
import ScrapedWebsitesSection from "@/components/Molecules/Dashboard/DataSource/ScrapedWebsitesSection";
import { getScrapePhaseLabel, type ScrapePhase } from "@/components/Molecules/Dashboard/scrapePhase";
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
import {
	DOCUMENT_UPLOAD_ACCEPT,
	splitSupportedDocumentFiles,
	UNSUPPORTED_DOCUMENT_TYPE_MESSAGE,
} from "@/lib/documentUpload";
import {
	useDeleteAllSources,
	useDeletePage,
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { CheckCircle2, FileText, Loader2, Trash2, Upload, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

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
	const [scrapePhase, setScrapePhase] = useState<ScrapePhase>("idle");
	const fileInputRef = useRef<HTMLInputElement>(null);
	const progressResetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	// Hooks
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const { mutate: deleteSource, mutateAsync: deleteSourceAsync, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deletePage, isPending: isDeletingPage } = useDeletePage();
	const { mutateAsync: deleteAllSourcesAsync, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();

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
		setScrapeProgress((prev) => (prev > 0 ? prev : 8));

		const intervalId = setInterval(() => {
			setScrapeProgress((prev) => {
				if (prev >= 92) {
					return prev;
				}

				const next = Math.min(prev + Math.floor(Math.random() * 7) + 2, 92);

				if (next >= 70) {
					setScrapePhase("indexing");
				} else if (next >= 30) {
					setScrapePhase("crawling");
				}

				return next;
			});
		}, 550);

		return () => clearInterval(intervalId);
	}, [isScrapingWeb]);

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

		scrapeWebsite(
			{ url: url.trim() },
			{
				onSuccess: () => {
					const normalizedUrl = url.trim();
					setScrapePhase("finalizing");
					setScrapeProgress(100);
					toast.success("Website scraped successfully!");
					if (mode === "wizard") {
						setUrl(normalizedUrl);
						setPendingWebsiteUrl(normalizedUrl);
						void waitForSourcesConsistency((data) =>
							(data?.websites || []).some((website) => website.rootUrl === normalizedUrl),
						);
					} else {
						setUrl("");
					}
					resetScrapeProgress();
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
					setScrapeProgress(0);
					setScrapePhase("idle");
				},
			},
		);
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || []);
		const { validFiles, invalidFiles } = splitSupportedDocumentFiles(files);
		if (invalidFiles.length > 0) {
			toast.error(UNSUPPORTED_DOCUMENT_TYPE_MESSAGE);
		}
		if (validFiles.length > 0) {
			setSelectedFiles((prev) => [...prev, ...validFiles]);
		}
	};

	const handleFilesSelected = (files: File[]) => {
		const { validFiles, invalidFiles } = splitSupportedDocumentFiles(files);
		if (invalidFiles.length > 0) {
			toast.error(UNSUPPORTED_DOCUMENT_TYPE_MESSAGE);
		}
		if (validFiles.length > 0) {
			setSelectedFiles((prev) => [...prev, ...validFiles]);
		}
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
					void waitForSourcesConsistency((data) => (data?.documents || []).length > 0);
				}
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isScraping = isScrapingWeb;
	const visibleWebsites = useMemo(() => (isDeleteAllSyncing ? [] : websites), [isDeleteAllSyncing, websites]);
	const visibleDocuments = useMemo(() => (isDeleteAllSyncing ? [] : documents), [isDeleteAllSyncing, documents]);
	const isPending =
		isScraping || isDeletingSource || isDeletingPage || isDeletingAll || isUploading || isDeleteAllSyncing;
	const isTrainingDone =
		mode === "wizard" &&
		(visibleWebsites.length > 0 || visibleDocuments.length > 0 || !!pendingWebsiteUrl || hasPendingDocumentTraining);
	const canProceed = isTrainingDone && !isPending;
	const sortedWebsites = useMemo(
		() => visibleWebsites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleWebsites],
	);
	const sortedDocuments = useMemo(
		() => visibleDocuments.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[visibleDocuments],
	);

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
											className="h-12 bg-white dark:bg-[#121212] shadow-[0px] !pl-6 rounded-[10px] !ml-0 border dark:border-[#484848] dark:text-white focus:shadow-[0px]"
										/>
									</div>
								</div>
							</div>

							<div>
								<Button
									type="submit"
									disabled={isPending || isUrlLocked}
									className={`h-12 ${isUrlLocked ? "bg-green-600 hover:bg-green-600" : ""}`}
								>
									{isScraping ? (
										<>
											<Loader2 className="mr-2 h-5 w-5 animate-spin" />
											Scraping Website...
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
							<div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-3">
								<div className="mb-2 flex items-center justify-between text-xs font-medium text-blue-900">
									<span>{getScrapePhaseLabel(scrapePhase)}</span>
									<span>{Math.round(scrapeProgress)}%</span>
								</div>
								<div className="h-2 w-full overflow-hidden rounded-full bg-blue-100">
									<div
										className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 ease-out"
										style={{ width: `${scrapeProgress}%` }}
									/>
								</div>
							</div>
						)}

						{/* Document Upload Section */}
						<div className="mt-3">
							<label htmlFor="upload-documents" className="text-[16px] font-medium leading-6 mb-2 inline-block">
								Upload Documents
							</label>
							<UploadDropzone2
								label="Upload Documents"
								helperText="Drag and drop your files here or upload files."
								disabled={isPending}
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
								disabled={isPending}
							/>

							<div className="flex items-center justify-between pt-5">
								<p className="text-sm text-gray-600">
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
								<div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
									<p className="text-sm font-medium text-gray-700 mb-3">Selected Files ({selectedFiles.length}):</p>
									<div className="space-y-2 max-h-60 overflow-y-auto">
										{selectedFiles.map((file) => (
											<div
												key={`${file.name}-${file.size}-${file.lastModified}`}
												className="h-full rounded-full bg-gradient-to-r from-[#6B0CDE] to-[#F74945] transition-all duration-500 ease-out"
												style={{ width: `${scrapeProgress}%` }}
											/>
										))}
									</div>
								</div>
							)}

							{/* Document Upload Section */}
							<div className="mt-3">
								<label htmlFor="upload-documents" className="text-[16px] font-medium leading-6 mb-2 inline-block">
									Upload Documents
								</label>
								<UploadDropzone2
									label="Upload Documents"
									helperText="Drag and drop your files here or upload files."
									disabled={isPending}
									multiple
									accept={DOCUMENT_UPLOAD_ACCEPT}
									onFilesSelected={handleFilesSelected}
								/>

								<input
									ref={fileInputRef}
									type="file"
									multiple
									accept={DOCUMENT_UPLOAD_ACCEPT}
									onChange={handleFileSelect}
									className="hidden"
									disabled={isPending}
								/>

								<div className="flex items-center justify-between pt-5">
									<p className="text-sm text-gray-600">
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
													key={index}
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
						</div>

						<ScrapedWebsitesSection
							websites={sortedWebsites}
							isPending={isPending}
							deletingWebsiteUrl={deletingWebsiteUrl}
							deletingPageUrl={deletingPageUrl}
							onDeleteAll={handleDeleteAllData}
							onDeleteWebsite={handleDeleteWebsite}
							onDeletePage={handleDeletePage}
						/>

						{sortedDocuments.length > 0 && (
							<div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
								<div className="mb-3 flex items-center justify-between gap-3">
									<div className="flex items-center gap-2">
										<CheckCircle2 className="h-4 w-4 text-green-600" />
										<h2 className="text-base font-semibold text-gray-900">
											Trained Documents ({sortedDocuments.length})
										</h2>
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
											className="flex items-center justify-between rounded-lg border border-green-100 bg-green-50 p-3"
										>
											<div className="flex min-w-0 items-center gap-3">
												<FileText className="h-4 w-4 flex-shrink-0 text-green-600" />
												<div className="min-w-0">
													<p className="truncate text-sm font-medium text-gray-900">
														{doc.title || doc.url?.replace("document://", "")}
													</p>
													<p className="truncate text-xs text-gray-600">{doc.filename || doc.url}</p>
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
							<div className="flex justify-end mt-auto">
								<Button onClick={onNext} disabled={!canProceed}>
									{canProceed ? <>Next: Customize Widget</> : "Complete training to continue"}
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
