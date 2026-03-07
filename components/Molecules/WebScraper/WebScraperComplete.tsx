"use client";

import { Button } from "@/components/ui/button";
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
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { FileText, Globe, Loader2, Trash2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export default function WebScraperComplete() {
	const [url, setUrl] = useState("");
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Hooks
	const { user } = useAuth();
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sourcesData, isLoading: isLoadingSources } = useFetchSources();
	const { mutate: deleteSource, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deleteAllSources, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();
	const websites = sourcesData?.websites || [];
	const documents = sourcesData?.documents || [];
	const planType = normalizeDocumentPlanType(sourcesData?.documentUsage?.planType ?? user?.plan_type);
	const uploadedDocumentsCount = sourcesData?.documentUsage?.documentsUsed ?? documents.length;
	const documentLimit = sourcesData?.documentUsage?.documentsLimit ?? getDocumentPlanLimit(planType);
	const documentsRemaining = documentLimit === null ? null : Math.max(0, documentLimit - uploadedDocumentsCount);
	const isDocumentLimitReached = documentLimit !== null && documentsRemaining === 0;
	const totalSources = websites.length + documents.length;
	const flattenedSources = [
		...websites.map((website) => ({
			url: website.rootUrl,
			title: website.title || website.rootUrl,
			type: "website" as const,
		})),
		...documents.map((document) => ({
			url: document.url,
			title: document.title || document.url?.replace("document://", "") || "Document",
			type: "document" as const,
		})),
	];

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
					setUrl("");
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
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
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const handleDeleteSource = (sourceUrl: string) => {
		deleteSource(sourceUrl, {
			onSuccess: () => {
				toast.success("Source deleted successfully!");
			},
			onError: (error) => {
				toast.error(error.message || "Failed to delete source");
			},
		});
	};

	const handleDeleteAll = () => {
		if (totalSources === 0) {
			toast.error("No sources to delete");
			return;
		}

		if (window.confirm(`Are you sure you want to delete all ${totalSources} sources?`)) {
			deleteAllSources(undefined, {
				onSuccess: () => {
					toast.success("All sources deleted successfully!");
				},
				onError: (error) => {
					toast.error(error.message || "Failed to delete all sources");
				},
			});
		}
	};

	const isPending = isScrapingWeb || isDeletingSource || isDeletingAll || isUploading;

	return (
		<div className="w-full max-w-6xl mx-auto p-6 space-y-6">
			{/* Web Scraper Section */}
			<div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
				<div className="mb-6">
					<h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
						Web Scraper
					</h2>
					<p className="text-gray-600">Enter a website URL to scrape its content</p>
				</div>

				<form onSubmit={handleScrape} className="space-y-4">
					<div className="space-y-2">
						<label htmlFor="scrape-url" className="text-sm font-medium text-gray-700">
							Website URL
						</label>
						<div className="relative">
							<Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
							<Input
								id="scrape-url"
								type="url"
								placeholder="https://example.com"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								className="pl-11 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-base"
								disabled={isPending}
							/>
						</div>
						<p className="text-xs text-gray-500">Enter the full URL including http:// or https://</p>
					</div>

					<Button
						type="submit"
						disabled={isPending}
						className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 transform hover:scale-[1.02]"
					>
						{isScrapingWeb ? (
							<>
								<Loader2 className="mr-2 h-5 w-5 animate-spin" />
								Scraping Website...
							</>
						) : (
							<>
								<Globe className="mr-2 h-5 w-5" />
								Scrape Website
							</>
						)}
					</Button>
				</form>
			</div>

			{/* Document Upload Section */}
			<div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
				<div className="mb-6">
					<h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mb-2">
						Upload Documents
					</h2>
					<p className="text-gray-600">Upload multiple documents (PDF, DOCX, TXT, XLSX, etc.)</p>
				</div>

				<div className="space-y-4">
					<div className="flex items-center gap-4">
						<input
							ref={fileInputRef}
							type="file"
							accept={DOCUMENT_UPLOAD_ACCEPT}
							multiple
							onChange={handleFileSelect}
							className="hidden"
							id="file-upload"
							disabled={isPending || isDocumentLimitReached}
						/>
						<label
							htmlFor="file-upload"
							className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 transition-all"
						>
							<FileText className="h-5 w-5 text-gray-600" />
							<span className="text-sm font-medium text-gray-700">Select Files</span>
						</label>

						<div className="text-sm text-gray-500">
							{documentsRemaining === null
								? `${planType.charAt(0).toUpperCase() + planType.slice(1)} plan: ${getDocumentLimitCopy(documentLimit)}`
								: `${uploadedDocumentsCount}/${documentLimit} uploaded, ${documentsRemaining} remaining on ${planType} plan`}
						</div>

						{isDocumentLimitReached && (
							<p className="text-sm text-red-500">
								Document limit reached. Delete an uploaded document or upgrade to add more.
							</p>
						)}

						{selectedFiles.length > 0 && (
							<Button
								onClick={handleUploadDocuments}
								disabled={isPending}
								className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white"
							>
								{isUploading ? (
									<>
										<Loader2 className="mr-2 h-5 w-5 animate-spin" />
										Uploading...
									</>
								) : (
									<>
										<Upload className="mr-2 h-5 w-5" />
										Upload {selectedFiles.length} File(s)
									</>
								)}
							</Button>
						)}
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
			</div>

			{/* Sources List Section */}
			<div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
							Scraped Sources
						</h2>
						<p className="text-gray-600">Manage your scraped websites and uploaded documents</p>
					</div>
					{totalSources > 0 && (
						<Button
							onClick={handleDeleteAll}
							disabled={isPending}
							variant="destructive"
							className="bg-red-600 hover:bg-red-700"
						>
							{isDeletingAll ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Deleting...
								</>
							) : (
								<>
									<Trash2 className="mr-2 h-4 w-4" />
									Delete All ({totalSources})
								</>
							)}
						</Button>
					)}
				</div>

				{isLoadingSources ? (
					<div className="flex items-center justify-center py-12">
						<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
						<span className="ml-3 text-gray-600">Loading sources...</span>
					</div>
				) : totalSources === 0 ? (
					<div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
						<FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
						<p className="text-gray-600 font-medium">No sources found</p>
						<p className="text-sm text-gray-500 mt-1">Scrape a website or upload documents to get started</p>
					</div>
				) : (
					<div className="space-y-3 max-h-[500px] overflow-y-auto">
						{flattenedSources.map((source, index) => (
							<div
								key={index}
								className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
							>
								<div className="flex items-center gap-3 flex-1 min-w-0">
									{source.type === "document" ? (
										<FileText className="h-5 w-5 text-green-600 flex-shrink-0" />
									) : (
										<Globe className="h-5 w-5 text-blue-600 flex-shrink-0" />
									)}
									<div className="flex-1 min-w-0">
										<p className="text-sm font-medium text-gray-900 truncate">{source.title || source.url}</p>
										<p className="text-xs text-gray-500 truncate">{source.url}</p>
									</div>
								</div>
								<Button
									onClick={() => handleDeleteSource(source.url)}
									disabled={isPending}
									variant="ghost"
									size="sm"
									className="ml-2 text-red-600 hover:text-red-700 hover:bg-red-50 flex-shrink-0"
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
