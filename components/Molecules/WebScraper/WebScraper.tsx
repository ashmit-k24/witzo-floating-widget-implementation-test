"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useScrapeWebsite } from "@/providers/webScraper";
import { Globe, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function WebScraper() {
	const [url, setUrl] = useState("");
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const [scrapedData, setScrapedData] = useState<any>(null);
	const { mutate: scrapeWebsite, isPending } = useScrapeWebsite();

	const validateUrl = (urlString: string): boolean => {
		try {
			const urlObj = new URL(urlString);
			// Check if protocol is http or https
			if (!["http:", "https:"].includes(urlObj.protocol)) {
				return false;
			}
			// Check if hostname is valid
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

		// Validate URL format
		if (!validateUrl(url)) {
			toast.error("Please enter a valid URL (e.g., https://example.com)");
			return;
		}

		setScrapedData(null);

		scrapeWebsite(
			{ url: url.trim() },
			{
				onSuccess: (data) => {
					toast.success("Website scraped successfully!");
					setScrapedData(data);
					setUrl("");
				},
				onError: (error) => {
					toast.error(error.message || "Something went wrong while scraping");
				},
			},
		);
	};

	return (
		<div className="w-full max-w-4xl mx-auto p-6">
			<div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
				<div className="mb-6">
					<h2 className="text-3xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
						Web Scraper
					</h2>
					<p className="text-gray-600">Enter a website URL to scrape its content</p>
				</div>

				<form onSubmit={handleScrape} noValidate className="space-y-4">
					<div className="space-y-2">
						<label htmlFor="scrape-url" className="text-sm font-medium text-gray-700">
							Website URL
						</label>
						<div className="relative">
							<Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
							<Input
								id="scrape-url"
								type="text"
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
						className="w-full h-12 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium transition-all duration-200 transform hover:scale-[1.02]"
					>
						{isPending ? (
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

				{scrapedData && (
					<div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
						<h3 className="text-lg font-semibold text-gray-800 mb-4">Scraped Data</h3>
						<div className="bg-white p-4 rounded-lg border border-gray-200 max-h-96 overflow-auto">
							<pre className="text-sm text-gray-700 whitespace-pre-wrap break-words">
								{JSON.stringify(scrapedData, null, 2)}
							</pre>
						</div>
						<div className="mt-4 flex gap-2">
							<Button
								onClick={() => {
									navigator.clipboard.writeText(JSON.stringify(scrapedData, null, 2));
									toast.success("Copied to clipboard!");
								}}
								variant="outline"
								className="border-gray-300 hover:bg-gray-100"
							>
								Copy to Clipboard
							</Button>
							<Button
								onClick={() => {
									const dataStr = JSON.stringify(scrapedData, null, 2);
									const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
									const exportFileDefaultName = `scraped-data-${Date.now()}.json`;

									const linkElement = document.createElement("a");
									linkElement.setAttribute("href", dataUri);
									linkElement.setAttribute("download", exportFileDefaultName);
									linkElement.click();
									toast.success("Downloaded as JSON file!");
								}}
								variant="outline"
								className="border-gray-300 hover:bg-gray-100"
							>
								Download JSON
							</Button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
