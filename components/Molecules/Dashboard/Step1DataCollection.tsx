"use client";

import UploadDropzone from "@/components/Atoms/UploadDropzone/UploadDropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	useDeleteAllSources,
	useDeleteSource,
	useFetchSources,
	useScrapeWebsite,
	useScraperProgress,
	useUploadDocuments,
} from "@/providers/webScraper";
import { CheckCircle2, FileText, Globe, Loader2, Trash2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface Step1DataCollectionProps {
	onNext: () => void;
}

export default function Step1DataCollection({ onNext }: Step1DataCollectionProps) {
	const [url, setUrl] = useState("");
	const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	// Hooks
	const { mutate: scrapeWebsite, isPending: isScrapingWeb } = useScrapeWebsite();
	const { data: scrapingProgress } = useScraperProgress();
	const { data: sources = [], isLoading: isLoadingSources, refetch } = useFetchSources();
	const { mutate: deleteSource, isPending: isDeletingSource } = useDeleteSource();
	const { mutate: deleteAllSources, isPending: isDeletingAll } = useDeleteAllSources();
	const { mutate: uploadDocuments, isPending: isUploading } = useUploadDocuments();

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
				refetch();
			},
			onError: (error) => {
				toast.error(error.message || "Failed to upload documents");
			},
		});
	};

	const isScraping = isScrapingWeb || scrapingProgress?.isScraping;
	const isPending = isScraping || isDeletingSource || isDeletingAll || isUploading;
	const hasData = sources.length > 0;

	return (
		<div className="w-full space-y-6">
			{/* Web Scraper Section */}

			<form onSubmit={handleScrape} className="space-y-4 flex items-center w-full gap-2">
				<div className="w-8/12">
					<div className="space-y-2 -mt-[7px]">
						<label htmlFor="scrape-url" className="text-[16px] font-medium leading-6 mb-2 inline-block">
							Your website
						</label>
						<div className="relative">
							<Input
								id="scrape-url"
								type="url"
								variant="auth"
								placeholder="https://example.com"
								value={url}
								onChange={(e) => setUrl(e.target.value)}
								disabled={isPending}
								className="h-12"
							/>
						</div>
					</div>
				</div>

				<div>
					<Button type="submit" disabled={isPending} className="h-12">
						{isScraping ? (
							<>
								<Loader2 className="mr-2 h-5 w-5 animate-spin" />
								Scraping Website...
							</>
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

				{selectedFiles.length > 0 && (
					<div className="flex items-center justify-between">
						<p className="text-sm text-gray-600">{selectedFiles.length} file(s) selected</p>
						<Button onClick={handleUploadDocuments} disabled={isPending} className="h-12">
							{isUploading ? (
								<>
									<Loader2 className="mr-2 h-5 w-5 animate-spin" />
									Uploading...
								</>
							) : (
								<>
									<Upload className="mr-2 h-5 w-5" />
									Upload
								</>
							)}
						</Button>
					</div>
				)}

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

			<div className="flex justify-end pt-4">
				<Button
					onClick={onNext}
					disabled={!hasData}
					size="lg"
					className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8"
				>
					{hasData ? (
						<>
							Next: Customize Widget
							<CheckCircle2 className="ml-2 h-5 w-5" />
						</>
					) : (
						"Add data to continue"
					)}
				</Button>
			</div>
		</div>
	);
}
