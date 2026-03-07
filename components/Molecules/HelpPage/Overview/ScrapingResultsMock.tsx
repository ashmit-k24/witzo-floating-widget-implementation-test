"use client";

import { motion } from "framer-motion";
import { Search, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrowserFrame from "./BrowserFrame";

const ScrapingResultsMock = () => (
	<BrowserFrame title="Website Scraping Results">
		<div className="flex flex-col gap-4 h-full">
			<div className="flex items-center justify-between mb-2">
				<div className="flex items-start gap-2">
					<div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
						<Search className="w-4 h-4 text-emerald-600" />
					</div>
					<div className="">
						<h4 className="text-xs font-bold text-gray-800 !mb-0">42 Pages Discovered</h4>
						<p className="text-[10px] text-[#0f172a] !mb-0">Review and select pages for training</p>
					</div>
				</div>
			</div>

			<div className="flex-1 space-y-2 overflow-hidden">
				{[
					{
						url: "/about",
						title: "About Us - Our Mission",
						content: "We are a leading provider of digital solutions...",
					},
					{
						url: "/pricing",
						title: "Pricing Plans & Packages",
						content: "Choose the perfect plan for your business needs.",
					},
					{
						url: "/faq",
						title: "Frequently Asked Questions",
						content: "Find answers to commonly asked questions about our services.",
					},
				].map((page, i) => (
					<motion.div
						key={i}
						initial={{ opacity: 0, x: -10 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ delay: i * 0.1 }}
						className="p-3 rounded-xl border border-gray-50 bg-gray-50/30 flex items-start gap-3 group hover:border-emerald-100 hover:bg-emerald-50/20 transition-all"
					>
						<div className="w-4 h-4 mt-0.5 rounded-sm border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center">
							<Check className="w-3 h-3 text-white" />
						</div>
						<div className="flex-1 space-y-1">
							<div className="flex items-center justify-between">
								<span className="text-[12px] font-bold text-emerald-600 bg-white px-2 py-0.5 rounded border border-emerald-50">
									{page.url}
								</span>
								<span className="text-[10px] text-[#0f172a]">Scraped successfully</span>
							</div>
							<div className="text-[11px] font-bold text-[#0f172a]">{page.title}</div>
							<div className="text-[10px] text-[#0f172a] line-clamp-1">{page.content}</div>
						</div>
					</motion.div>
				))}
			</div>

			<div className="pt-4 border-t border-gray-50 mt-auto">
				<Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm py-5 shadow-lg shadow-emerald-100">
					Confirm for Training
				</Button>
			</div>
		</div>
	</BrowserFrame>
);

export default ScrapingResultsMock;
