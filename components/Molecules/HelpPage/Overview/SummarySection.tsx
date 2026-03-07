"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const SummarySection = () => (
	<motion.section {...fadeInUp} className="mb-40">
		<div className="bg-white">
			<div className="flex items-center gap-3 mb-2">
				<div>
					<h2 className="text-4xl font-medium text-gray-900 tracking-tight">Summary</h2>
					<p className="text-gray-500 mt-1">Deploying automation for real business outcomes</p>
				</div>
			</div>

			<div className="space-y-6 text-gray-600 leading-relaxed text-[15px]">
				<p>
					Getting started for WITZO is intentionally practical. Register. Add your website URL. Review scraped pages.
					Train the AI. Customize the widget. Embed the script. Monitor performance.
				</p>
				<p>
					The system works best when treated as a structured extension of your website, not a decorative feature. With
					thoughtful page selection, clean training data, and ongoing review, WITZO turns static content into a
					responsive, conversational experience. A disciplined approach to deploying your WITZO AI agent ensures that
					automation supports real business outcomes rather than adding complexity.
				</p>
			</div>
		</div>
	</motion.section>
);

export default SummarySection;
