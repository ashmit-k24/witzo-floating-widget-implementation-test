"use client";

import { motion } from "framer-motion";
import ScrapingResultsMock from "@/components/Molecules/HelpPage/Overview/ScrapingResultsMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const ScrapeStructureSection = () => (
	<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="relative order-2 lg:order-1">
			<ScrapingResultsMock />
		</motion.div>
		<motion.div {...fadeInUp} className="space-y-6 order-1 lg:order-2">
			<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">
				How WITZO Converts Your Website into an AI Agent
			</h2>
			<div className="space-y-4 text-slate-600 leading-relaxed text-sm">
				<p>
					WITZO turns your existing website content into a conversational AI agent by scraping, structuring, and
					indexing your pages for retrieval based responses.
				</p>
				<p>
					Instead of manually feeding FAQs or building decision trees, you provide your website URL. The platform scans
					publicly accessible pages, extracts readable content, and prepares it for training. You then see a list of the
					pages discovered, giving you visibility before proceeding.
				</p>
				<p className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 font-medium">
					That visibility is not cosmetic. Many chatbot tools train blindly on whatever they can access. In practice,
					that reduces answer quality. By showing scraped URLs before training, WITZO allows you to exclude irrelevant
					pages such as outdated blog posts, legal pages, or temporary landing pages.
				</p>
			</div>
		</motion.div>
	</section>
);

export default ScrapeStructureSection;
