"use client";

import { motion } from "framer-motion";
import { Cpu, Globe, MessageSquare } from "lucide-react";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const TrainingProcessSection = () => (
	<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-1">
			<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">How the Training Process Works</h2>
			<div className="space-y-4 text-[#0f172a] leading-relaxed text-sm">
				<p className="!mb-1">
					Training in WITZO means structuring your website content into a searchable knowledge base that the AI can
					reference during conversations.
				</p>
				<p className="!mb-1">
					The system does not memorize entire pages in a static way. It segments content and builds indexed
					representations. When a visitor asks a question, the AI retrieves relevant segments and generates a response
					grounded in your actual website.
				</p>
				<p className="!mb-1">
					This retrieval based structure reduces fabricated answers and keeps conversations tied to real business
					information. That is critical for credibility.
				</p>
				<p className="!mb-6">
					From a performance perspective, early monitoring matters. During the first few days, review conversation logs
					to see which questions trigger fallback responses. Those gaps often highlight either missing website content
					or pages that were not included during scraping.
				</p>

				<a href="#" className="bg-VariantBlack py-2 px-5 rounded-2xl text-white">
					structuring website content for chat agents
				</a>
			</div>
		</motion.div>
		<motion.div {...fadeInUp} className="relative order-1 lg:order-2">
			<div className="aspect-square bg-slate-50 rounded-[48px] border border-slate-100 flex items-center justify-center p-12 overflow-hidden relative">
				<div className="absolute inset-0 bg-gradient-radial from-violet-100/40 to-transparent" />
				<div className="grid grid-cols-3 gap-6 relative z-10 w-full max-w-sm">
					{[...Array(9)].map((_, i) => (
						<motion.div
							key={i}
							initial={{ opacity: 0.3, scale: 0.8 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ delay: i * 0.05, duration: 1 }}
							className={`h-20 rounded-2xl border-2 ${i === 4 ? "bg-violet-600 border-violet-700 shadow-xl shadow-violet-200" : "bg-white border-gray-100 shadow-sm"} flex items-center justify-center`}
						>
							{i === 0 && <Globe className="w-8 h-8 text-blue-400 opacity-60" />}
							{i === 4 && <Cpu className="w-8 h-8 text-white animate-pulse" />}
							{i === 8 && <MessageSquare className="w-8 h-8 text-violet-400 opacity-60" />}
							{i !== 0 && i !== 4 && i !== 8 && <div className="w-8 h-1 bg-gray-50 rounded-full" />}
						</motion.div>
					))}
				</div>
			</div>
		</motion.div>
	</section>
);

export default TrainingProcessSection;
