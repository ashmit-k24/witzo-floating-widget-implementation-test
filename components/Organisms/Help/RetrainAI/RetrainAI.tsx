"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	RefreshCcw,
	ArrowRight,
	Layout,
	History,
	FileWarning,
	FileCheck,
	CheckCircle2,
	AlertCircle,
	Search,
	Globe,
	Trash2,
	Target,
	Zap,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const RetrainAI = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">Retraining and Updating Knowledge</h1>
				<p className="text-gray-600 text-lg mt-4 font-medium !mb-0">
					Retrain your Data Sources to refresh AI knowledge after content changes.
				</p>
			</motion.div>

			{/* When to retrain */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<RefreshCcw size={22} className="text-black" />
					When to retrain
				</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium">Retrain when:</p>
				<div className="grid md:grid-cols-2 gap-4">
					{["Website content changes", "Pages are removed", "Documents are updated", "Pricing or policies change"].map(
						(item, i) => (
							<div
								key={i}
								className="flex gap-4 items-center p-5 bg-white border border-gray-200/90 rounded-xl hover:bg-gray-50 transition-all hover:shadow-sm"
							>
								<div className="w-2 h-2 rounded-full bg-black shrink-0" />
								<p className="text-gray-700 font-medium text-lg !mb-0">{item}</p>
							</div>
						),
					)}
				</div>
				<div className="mt-8 flex gap-4 items-center bg-gray-50 p-5 border-l-4 border-black rounded-r-xl">
					<AlertCircle size={20} className="text-black shrink-0" />
					<p className="text-black font-bold !mb-0 text-lg italic">Outdated content results in outdated answers.</p>
				</div>
			</motion.section>

			{/* Full retrain vs selective retrain */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Full retrain vs selective retrain</h2>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden shadow-sm shadow-transparent hover:shadow-gray-200/50 transition-all">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="text-black font-bold px-6 py-4">Option</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Description</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							<TableRow className="hover:bg-gray-50/50 transition-colors">
								<TableCell className="font-bold text-black px-6 py-5 align-top">Full retrain:</TableCell>
								<TableCell className="text-gray-700 px-6 py-5">
									<div className="space-y-2">
										<p className="!mb-0 font-medium">Reprocesses entire source</p>
										<p className="text-sm text-gray-500 italic !mb-0">Recommended after major changes</p>
									</div>
								</TableCell>
							</TableRow>
							<TableRow className="hover:bg-gray-50/50 transition-colors">
								<TableCell className="font-bold text-black px-6 py-5 align-top">Selective retrain:</TableCell>
								<TableCell className="text-gray-700 px-6 py-5">
									<div className="space-y-2">
										<p className="!mb-0 font-medium">Use when updating specific pages or files</p>
										<p className="text-sm text-gray-500 italic !mb-0">If many pages changed, use full retrain.</p>
									</div>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Website updates */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Website updates</h2>
				<p className="text-gray-700 text-lg mb-6">After updating your website:</p>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-8">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Data Sources", icon: <Layout size={18} /> },
								{ step: "2", text: "Select your website", icon: <Globe size={18} /> },
								{ step: "3", text: "Click Retrain", icon: <RefreshCcw size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5">
										<div className="flex items-center gap-3">
											{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
												className: "text-black shrink-0",
											})}
											{item.text}
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Handling large content changes */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Handling large content changes</h2>
				<p className="text-gray-700 text-lg mb-6">For large updates:</p>
				<div className="space-y-4 mb-8">
					{["Remove outdated sources first", "Confirm new content is live", "Run full retrain"].map((item, i) => (
						<div
							key={i}
							className="flex gap-4 items-center border-b border-gray-100 pb-4 last:border-0 px-2 transition-colors hover:bg-gray-50/30"
						>
							<CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
							<p className="text-gray-700 text-lg font-medium !mb-0">{item}</p>
						</div>
					))}
				</div>
				<div className="bg-gray-50 p-6 rounded-xl flex items-center gap-4 border-l-4 border-black">
					<Target size={24} className="text-black shrink-0" />
					<p className="text-black font-bold text-lg !mb-0 italic leading-relaxed">
						This prevents duplicate or conflicting information.
					</p>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="border-t border-gray-200 pt-12">
					<div className="flex items-start gap-4 mb-6">
						<AlertCircle className="text-black mt-1" size={24} />
						<div className="space-y-4">
							<h2 className="text-xl font-bold mb-0 text-black">Important Notes or Limitations</h2>
							<p className="text-gray-700 text-lg leading-relaxed !mb-0">
								Training time depends on content size and plan limits.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200 pt-12">
				<h3 className="text-lg font-bold text-black">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Add Your Website for Training", slug: "add-website" },
						{ title: "Review and Manage Scraped Pages", slug: "manage-pages" },
						{ title: "Improving Answer Accuracy", slug: "improve-answers" },
					].map((article, i) => (
						<a
							key={i}
							href={`/help/${article.slug}`}
							className="p-5 border border-gray-200/90 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group min-h-30 flex flex-col justify-between hover:shadow-gray-200/50"
						>
							<h4 className="text-sm text-gray-900 group-hover:text-black font-bold transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-auto group-hover:text-black transition-colors">
								View Guide <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
							</div>
						</a>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default RetrainAI;
