"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Globe,
	Languages,
	FileText,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	Layout,
	Search,
	MousePointer2,
	BookOpen,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const MultiLanguage = () => {
	const relatedDocs = [
		{
			title: "How to Add Your Website for Training",
			slug: "add-website",
		},
		{
			title: "How Witzo Scrapes and Indexes Content",
			slug: "manage-pages",
		},
		{
			title: "Widget Customization Guide",
			slug: "customize-widget",
		},
	];

	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Header */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 !mb-4">Multi-Language Support</h1>
				<section>
					<p className="text-lg text-gray-600 leading-relaxed font-normal">
						Witzo supports multilingual content at the data level, but does not yet provide a dedicated language
						configuration interface.
					</p>
				</section>
			</motion.div>

			{/* Overview Section */}
			<motion.section {...fadeInUp} className="section-space" id="overview">
				<h2 className="text-xl font-bold text-black mb-6">Overview</h2>
				<div className="space-y-4 max-w-4xl">
					<p className="leading-relaxed text-gray-700">
						If your website or documents contain content in multiple languages, Witzo can index and respond using that
						content. Language behavior depends on your Data Sources. There is no separate language settings panel in the
						dashboard.
					</p>
				</div>
			</motion.section>

			{/* How Multilingual Content Works */}
			<motion.section {...fadeInUp} className="section-space" id="how-it-works">
				<h2 className="text-xl font-bold text-black mb-6 border-b border-gray-100 pb-2">
					How Multilingual Content Works
				</h2>
				<p className="mb-6 text-gray-700 font-medium">
					Witzo indexes the content you provide in Data Sources. If your website includes:
				</p>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
					{[
						{ lang: "English pages", icon: <Languages size={18} className="text-blue-600" /> },
						{ lang: "Arabic pages", icon: <Languages size={18} className="text-emerald-600" /> },
						{ lang: "French product documents", icon: <FileText size={18} className="text-rose-600" /> },
					].map((item, i) => (
						<div
							key={i}
							className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200/90 rounded-lg hover:shadow-md transition-shadow"
						>
							<div className="p-2 bg-white rounded-md border border-gray-100">{item.icon}</div>
							<span className="text-sm font-bold text-black">{item.lang}</span>
						</div>
					))}
				</div>

				<div className="space-y-8">
					<p className="text-gray-700 leading-relaxed">
						All of that content is scraped, chunked, and stored in the knowledge index.
					</p>

					<div className="space-y-6">
						<h4 className="font-bold text-black text-sm uppercase tracking-wider">When a visitor asks a question:</h4>
						<ul className="space-y-4 mt-6">
							{[
								"The system retrieves relevant chunks from your indexed content.",
								"The AI generates a response based on those chunks.",
								"The response language typically follows the visitor’s question language.",
							].map((step, i) => (
								<li key={i} className="flex gap-4 items-start">
									<div className="flex items-center justify-center w-6 h-6 rounded-full bg-black/50 text-white text-[10px] font-bold shrink-0 mt-0.5">
										{i + 1}
									</div>
									<p className="!mb-0 text-gray-700 leading-relaxed font-medium">{step}</p>
								</li>
							))}
						</ul>
					</div>

					<div className="p-5 bg-gray-50 border border-gray-200/90 rounded-xl space-y-4">
						<p className="text-sm font-bold text-black flex items-center gap-2">
							<MousePointer2 size={16} className="text-black" />
							Language behavior depends on:
						</p>
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
							{["Quality of multilingual content", "Clear page structure", "Consistent translations across pages"].map(
								(factor, i) => (
									<div key={i} className="flex items-center gap-2 text-gray-700">
										<div className="w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0" />
										<span className="text-xs font-semibold">{factor}</span>
									</div>
								),
							)}
						</div>
						<p className="text-sm text-gray-500 italic !mt-4 border-t border-gray-200 pt-3">
							There is no manual language switcher inside the widget configuration.
						</p>
					</div>
				</div>
			</motion.section>

			{/* No Dedicated Language UI Yet */}
			<motion.section {...fadeInUp} className="section-space" id="no-ui">
				<h2 className="text-xl font-bold text-black mb-6 border-b border-gray-100 pb-2">
					No Dedicated Language UI Yet
				</h2>
				<div className="space-y-6">
					<p className="text-gray-700 font-medium">Witzo does not currently provide:</p>

					<div className=" overflow-hidden rounded-md bg-white">
						<Table>
							<TableBody>
								{[
									"A language selection dropdown in the dashboard",
									"Per-language widget configuration",
									"Language-specific training controls",
								].map((item, i) => (
									<TableRow key={i} className="border-none">
										<TableCell className="py-4 px-6 flex items-center gap-4">
											<div className="w-1.5 h-1.5 rounded-full bg-gray-800 shrink-0" />
											<span className="text-sm text-black font-bold">{item}</span>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>

					<p className="italic text-gray-600 bg-gray-50 border-l-4 border-gray-400 pl-4 py-3 text-sm font-medium">
						All multilingual behavior is based on the indexed content itself. If your content is structured properly,
						the AI can respond correctly in supported languages.
					</p>
				</div>
			</motion.section>

			{/* Best Practices */}
			<motion.section {...fadeInUp} className="section-space" id="best-practices">
				<h2 className="text-xl font-bold text-black mb-8 border-b border-gray-100 pb-2">
					Best Practices for Multi-Language Setup
				</h2>

				<div className="space-y-15">
					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								1
							</div>
							<h3 className="text-lg font-bold text-black">Use Separate URLs Per Language</h3>
						</div>
						<div className="pl-11 space-y-4">
							<div className="bg-gray-50 p-4 rounded-lg border border-gray-200/90 inline-block min-w-[200px]">
								<p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Example:</p>
								<div>
									<p className="text-sm font-mono text-black !mb-2">example.com/en/</p>
									<p className="text-sm font-mono text-black">example.com/ar/</p>
								</div>
							</div>
							<p className="text-gray-700 text-sm font-medium">Avoid mixing languages on the same page.</p>
						</div>
					</div>

					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								2
							</div>
							<h3 className="text-lg font-bold text-black">Keep Translations Complete</h3>
						</div>
						<div className="pl-11 space-y-4">
							<p className="text-gray-700 text-sm font-medium">Partial translations reduce answer accuracy. Ensure:</p>
							<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
								{["Navigation", "Product descriptions", "FAQs", "Policy pages"].map((item, i) => (
									<div key={i} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-100 rounded-md">
										<CheckCircle2 size={14} className="text-black" />
										<span className="text-xs font-bold text-black">{item}</span>
									</div>
								))}
							</div>
							<p className="text-gray-600 text-sm italic">...are consistently translated.</p>
						</div>
					</div>

					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								3
							</div>
							<h3 className="text-lg font-bold text-black">Train All Language URLs</h3>
						</div>
						<div className="pl-11 space-y-4">
							<div className="bg-blue-50/50 border border-blue-100 p-4 rounded-lg">
								<p className="text-sm font-bold text-blue-900 mb-2">Go to:</p>
								<p className="text-sm text-blue-800 font-medium italic">Dashboard → Data Sources → Add URL</p>
							</div>
							<p className="text-gray-700 text-sm font-medium">Add each language root URL separately if needed.</p>
						</div>
					</div>

					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								4
							</div>
							<h3 className="text-lg font-bold text-black">Avoid Auto-Translated Content</h3>
						</div>
						<div className="pl-11">
							<p className="text-gray-700 text-sm font-medium leading-relaxed">
								Machine-only translations can reduce retrieval accuracy. Use clean, reviewed translations where
								possible.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Important Notes */}
			<motion.section
				{...fadeInUp}
				className="section-space p-8 bg-amber-50 rounded-2xl border border-amber-200/90"
				id="limitations"
			>
				<h2 className="text-xl font-bold text-black mb-8 border-b border-gray-200 pb-2">
					Important Notes or Limitations
				</h2>
				<ul className="space-y-6">
					{[
						"There is no dedicated language configuration screen.",
						"Language detection is based on user input and indexed content.",
						"Widget welcome message must be manually set in one language.",
						"Auto language switching UI is not currently available in the dashboard.",
					].map((note, i) => (
						<li key={i} className="flex gap-4 items-start">
							<ArrowRight size={18} className="text-amber-700 shrink-0 mt-0.5" />
							<p className="!mb-0 leading-relaxed text-black text-sm">{note}</p>
						</li>
					))}
				</ul>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{relatedDocs.map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<Link href={article.slug}>
								<h4 className="text-base text-gray-900 mb-4 group-hover:text-black font-medium transition-colors">
									{article.title}
								</h4>
								<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
									View Guide <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
								</div>
							</Link>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default MultiLanguage;
