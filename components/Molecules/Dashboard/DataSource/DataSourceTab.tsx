"use client";

import UploadDropzone from "@/components/Atoms/UploadDropzone/UploadDropzone";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	useDeleteAllSources,
	useDeletePage,
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { CheckCircle2, FileText, Globe, Loader2, Trash2, Upload, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function DataSourceTab({ onNext, mode = "wizard" }: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [isTrainingDone, setIsTrainingDone] = useState(false);
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const [deletingWebsiteUrl, setDeletingWebsiteUrl] = useState<string | null>(null);
	const [deletingPageUrl, setDeletingPageUrl] = useState<string | null>(null);
	const [deletingDocumentUrl, setDeletingDocumentUrl] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Hooks
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources, refetch } = useFetchSources();
	const websites = useMemo(() => sourcesData?.websites || [], [sourcesData]);
	const documents = useMemo(() => sourcesData?.documents || [], [sourcesData]);
	const { mutate: deleteSource, mutateAsync: deleteSourceAsync, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deletePage, isPending: isDeletingPage } = useDeletePage();
	const { mutate: deleteAllSources, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();

	useEffect(() => {
		if (mode === "wizard" && websites.length > 0) {
			const latestWebsite = websites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || ""))[0];
			if (latestWebsite?.rootUrl) {
				setUrl(latestWebsite.rootUrl);
				setIsTrainingDone(true);
			}
		}

		if (mode === "wizard" && documents.length > 0) {
			setIsTrainingDone(true);
		}
	}, [mode, websites, documents]);

	const isUrlLocked = mode === "wizard" && websites.length > 0;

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
					toast.success("Website scraped successfully!");
					const normalizedUrl = url.trim();
					if (mode === "wizard") {
						setUrl(normalizedUrl);
						setIsTrainingDone(true);
					} else {
						setUrl("");
					}
					refetch();
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
				},
			},
		);
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || []);
		setSelectedFiles((prev) => [...prev, ...files]);
	};

	const handleFilesSelected = (files: File[]) => {
		setSelectedFiles((prev) => [...prev, ...files]);
	};

	const handleRemoveFile = (index: number) => {
		setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
	};

	const handleUploadDocuments = () => {
		if (selectedFiles.length === 0) {
			toast.error("Please select at least one document");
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
				if (mode === "wizard") {
					setIsTrainingDone(true);
				}
				refetch();
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isScraping = isScrapingWeb;
	const isPending = isScraping || isDeletingSource || isDeletingPage || isDeletingAll || isUploading;
	const hasData = websites.length > 0 || documents.length > 0;
	const canProceed = hasData && isTrainingDone && !isPending;
	const sortedWebsites = useMemo(
		() => websites.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[websites],
	);
	const sortedDocuments = useMemo(
		() => documents.slice().sort((a, b) => (b.scrapedAt || "").localeCompare(a.scrapedAt || "")),
		[documents],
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
				refetch();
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
				refetch();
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
				refetch();
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete document");
				setDeletingDocumentUrl(null);
			},
		});
	};

	const handleDeleteAllData = () => {
		if (!window.confirm("Delete all scraped websites and all uploaded documents?")) {
			return;
		}
		deleteAllSources(undefined, {
			onSuccess: () => {
				toast.success("All data sources deleted");
				refetch();
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete all data sources");
			},
		});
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
			refetch();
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
		<div className="w-full  min-h-full flex flex-col gap-6  ">
			{/* Web Scraper Section */}

			<form onSubmit={handleScrape} className=" flex items-end w-full gap-2 justify-between">
				<div className="w-full">
					<div className="space-y-2">
						<label htmlFor="scrape-url" className="text-[16px] font-medium leading-6 mb-2 inline-block">
							Your website
						</label>
						<div className="relative">
							<Input
								id="scrape-url"
								type="url"
								variant="auth"
								placeholder="www.yourwebsite.com"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								disabled={isPending || isUrlLocked}
								className="h-12 bg-white"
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

			{/* Document Upload Section */}
			<div>
				<label htmlFor="upload-documents" className="text-[16px] font-medium leading-6 mb-2 inline-block">
					Upload Documents
				</label>
				<UploadDropzone
					label="Upload Documents"
					helperText="Drag and drop your files here or upload files."
					disabled={isPending}
					multiple
					onFilesSelected={handleFilesSelected}
				/>

				<input
					ref={fileInputRef}
					type="file"
					multiple
					onChange={handleFileSelect}
					className="hidden"
					disabled={isPending}
				/>

				<div className="flex items-center justify-between py-5">
					<p className="text-sm text-gray-600">
						{selectedFiles.length > 0 ? `${selectedFiles.length} file(s) selected` : "No files selected"}
					</p>
					<Button onClick={handleUploadDocuments} disabled={isPending || selectedFiles.length === 0} className="h-12">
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
							{selectedFiles.map((file, index) => (
								<div
									key={index}
									className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200"
								>
									<div className="flex items-center gap-3 flex-1 min-w-0">
										<FileText className="h-4 w-4 text-gray-500 flex-shrink-0" />
										<span className="text-sm text-gray-700 truncate">{file.name}</span>
										<span className="text-xs text-gray-500 flex-shrink-0">({(file.size / 1024).toFixed(1)} KB)</span>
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

			{/* Data Source List */}
			{sortedWebsites.length > 0 && (
				<div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
					<div className="mb-3 flex items-center justify-between gap-3">
						<div className="flex items-center gap-2">
							<CheckCircle2 className="h-4 w-4 text-blue-600" />
							<h2 className="text-base font-semibold text-gray-900">Scraped Websites ({sortedWebsites.length})</h2>
						</div>
						<Button
							variant="outline"
							size="sm"
							onClick={handleDeleteAllData}
							disabled={isPending}
							className="text-red-600 border-red-200 hover:bg-red-50"
						>
							<Trash2 className="h-4 w-4 mr-1" />
							Delete All
						</Button>
					</div>

					<Accordion type="multiple" className="space-y-2">
						{sortedWebsites.map((website) => (
							<AccordionItem
								key={website.rootUrl}
								value={website.rootUrl}
								className="!mt-0 !rounded-xl !bg-blue-50 !px-4 !py-3 !shadow-none hover:!shadow-none"
							>
								<AccordionTrigger className="!text-base !text-gray-900">
									<div className="w-full pr-2">
										<div className="flex items-center justify-between gap-3">
											<div className="flex min-w-0 items-center gap-2">
												<Globe className="h-4 w-4 flex-shrink-0 text-blue-600" />
												<span className="truncate text-sm font-medium">{website.rootUrl}</span>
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
											onClick={() => handleDeleteWebsite(website.rootUrl)}
											disabled={isPending}
											className="text-red-600 hover:bg-red-50"
										>
											{deletingWebsiteUrl === website.rootUrl ? (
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
													className="rounded-lg border border-blue-100 bg-white p-3 flex items-start justify-between gap-3"
												>
													<div className="min-w-0">
														<p className="truncate text-sm font-medium text-gray-900">
															{page.title || "Untitled page"}
														</p>
														<p className="mt-1 truncate text-xs text-gray-600">{page.url}</p>
													</div>
													<Button
														variant="ghost"
														size="sm"
														onClick={() => handleDeletePage(page.url)}
														disabled={isPending}
														className="text-red-600 hover:bg-red-50"
													>
														{deletingPageUrl === page.url ? (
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
						))}
					</Accordion>
				</div>
			)}

			{sortedDocuments.length > 0 && (
				<div className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
					<div className="mb-3 flex items-center justify-between gap-3">
						<div className="flex items-center gap-2">
							<CheckCircle2 className="h-4 w-4 text-green-600" />
							<h2 className="text-base font-semibold text-gray-900">Trained Documents ({sortedDocuments.length})</h2>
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
		</div>
	);
}
