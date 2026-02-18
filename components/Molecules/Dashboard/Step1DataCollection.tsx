"use client";

import UploadDropzone from "@/components/Atoms/UploadDropzone/UploadDropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	useDeleteAllSources,
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useUploadDocuments,
} from "@/providers/webScraper";
import { CheckCircle2, FileText, Loader2, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface Step1DataCollectionProps {
	onNext?: () => void;
	mode?: "wizard" | "standalone";
}

export default function Step1DataCollection({ onNext, mode = "wizard" }: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [isUrlLocked, setIsUrlLocked] = useState(false);
	const [isTrainingDone, setIsTrainingDone] = useState(false);
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Hooks
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: sources = [], isLoading: isLoadingSources, refetch } = useFetchSources();
	const { isPending: isDeletingSource } = useDeleteSource();
	const { isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();

	useEffect(() => {
		if (sources.length === 0) return;

		const websiteSources = sources.filter((source) => !source.url?.startsWith("document://"));
		if (websiteSources.length > 0) {
			const latestWebsite = websiteSources
				.slice()
				.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))[0];
			if (latestWebsite?.url) {
				setUrl(latestWebsite.url);
				setIsUrlLocked(true);
				setIsTrainingDone(true);
			}
		}

		const documentSources = sources.filter((source) => source.url?.startsWith("document://"));
		if (documentSources.length > 0) {
			setIsTrainingDone(true);
		}
	}, [sources]);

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
					setUrl(normalizedUrl);
					setIsUrlLocked(true);
					setIsTrainingDone(true);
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
			onSuccess: () => {
				toast.success(`${selectedFiles.length} document(s) uploaded successfully!`);
				setSelectedFiles([]);
				if (fileInputRef.current) {
					fileInputRef.current.value = "";
				}
				setIsTrainingDone(true);
				refetch();
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isScraping = isScrapingWeb;
	const isPending = isScraping || isDeletingSource || isDeletingAll || isUploading;
	const hasData = sources.length > 0;
	const canProceed = hasData && isTrainingDone && !isPending;

	const trainedDocuments = sources.filter((source) => source.url?.startsWith("document://"));

	if (isLoadingSources) {
		return (
			<div className="w-full flex-1 min-h-[200px] flex items-center justify-center">
				<Loader2 className="h-8 w-8 animate-spin text-blue-600" />
			</div>
		);
	}

	return (
		<div className="w-full flex-1 min-h-full flex flex-col gap-6">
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

			{/* Trained Documents List */}
			{trainedDocuments.length > 0 && (
				<div className="bg-green-50 rounded-lg p-4 border border-green-200">
					<p className="text-sm font-medium text-green-800 mb-3 flex items-center gap-2">
						<CheckCircle2 className="h-4 w-4" />
						Trained Documents ({trainedDocuments.length})
					</p>
					<div className="space-y-2 max-h-60 overflow-y-auto">
						{trainedDocuments.map((doc, index) => (
							<div
								key={index}
								className="flex items-center justify-between bg-white p-3 rounded-lg border border-green-200"
							>
								<div className="flex items-center gap-3 flex-1 min-w-0">
									<FileText className="h-4 w-4 text-green-600 flex-shrink-0" />
									<span className="text-sm text-gray-700 truncate">
										{doc.title || doc.url?.replace("document://", "")}
									</span>
								</div>
							</div>
						))}
					</div>
				</div>
			)}

			{/* Next Button */}
			{mode === "wizard" && onNext && (
				<div className="flex justify-end pt-4 mt-auto">
					<Button onClick={onNext} disabled={!canProceed}>
						{canProceed ? <>Next: Customize Widget</> : "Complete training to continue"}
					</Button>
				</div>
			)}
		</div>
	);
}
