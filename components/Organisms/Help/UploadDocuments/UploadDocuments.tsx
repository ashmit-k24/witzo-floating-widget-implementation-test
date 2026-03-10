"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	FileText,
	FileUp,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	Layout,
	Trash2,
	RefreshCcw,
	HelpCircle,
	Info,
	Zap,
	ShieldCheck,
	FileWarning,
	FilePlus,
	Target,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const UploadDocuments = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-slate-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">Upload Documents (PDF, DOC, CSV, XLSX, TXT)</h1>
				<p className="text-slate-600 text-lg mt-4 font-medium">
					Upload documents to expand your knowledge base beyond website content.
				</p>
			</motion.div>

			{/* Supported file types */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-slate-950 mb-6 flex items-center gap-2">
					<FileText size={22} className="text-slate-950" />
					Supported file types
				</h2>
				<p className="text-slate-700 mb-6">Witzo supports:</p>
				<div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 mb-8">
					{["PDF", "DOC", "DOCX", "CSV", "XLS", "XLSX", "TXT"].map((ext, i) => (
						<div
							key={i}
							className="px-4 py-3 bg-slate-50 border border-gray-200/90 rounded-lg text-slate-950 font-bold text-center text-sm"
						>
							{ext}
						</div>
					))}
				</div>

				<div className="mt-12">
					<h3 className="text-lg font-bold text-slate-950 mb-6">Plan Restriction:</h3>
					<div className="border border-gray-200/90 rounded-lg overflow-hidden shadow-sm shadow-transparent hover:shadow-slate-200/50 transition-shadow">
						<Table>
							<TableHeader className="bg-slate-50">
								<TableRow>
									<TableHead className="text-slate-950 font-bold px-6">Plan</TableHead>
									<TableHead className="text-slate-950 font-bold px-6 text-right">Limit</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{[
									{ plan: "Free", limit: "4 documents" },
									{ plan: "Basic", limit: "10 documents" },
									{ plan: "Enterprise", limit: "Unlimited documents" },
								].map((p, i) => (
									<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
										<TableCell className="font-medium text-slate-900 px-6">{p.plan}</TableCell>
										<TableCell className="text-slate-700 px-6 text-right">{p.limit}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</div>
			</motion.section>

			{/* File size considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-slate-950 mb-4">File size considerations</h2>
				<p className="text-slate-700 mb-6">Large files:</p>
				<ul className="space-y-4 mb-8">
					{[
						{ text: "Take longer to process", icon: <Zap size={18} className="text-blue-600" /> },
						{ text: "Increase chunk count", icon: <Layout size={18} className="text-slate-950" /> },
						{ text: "May impact retrieval precision", icon: <FileWarning size={18} className="text-amber-500" /> },
					].map((item, i) => (
						<li key={i} className="flex gap-4 items-start">
							<div className="shrink-0 mt-1">{item.icon}</div>
							<p className="text-slate-700 text-lg leading-relaxed mb-0">{item.text}</p>
						</li>
					))}
				</ul>
				<div className="bg-slate-50 text-white p-5 border-l-4 border-slate-400 rounded-r-lg">
					<p className="font-bold text-sm mb-0 uppercase tracking-widest leading-relaxed">
						Keep documents structured and focused.
					</p>
				</div>
			</motion.section>

			{/* When to upload documents */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-slate-950 mb-6">When to upload documents</h2>
				<p className="text-slate-700 text-lg mb-6">Upload documents when:</p>
				<div className="grid md:grid-cols-2 gap-6">
					{[
						"Pricing is not fully on website",
						"Product catalogs are in PDF",
						"Internal knowledge needs to be referenced",
						"Policies are stored offline",
					].map((item, i) => (
						<div
							key={i}
							className="flex gap-4 items-center p-4 border border-gray-200/90 rounded-xl hover:bg-slate-50 transition-colors"
						>
							<ArrowRight size={18} className="text-slate-950 shrink-0" />
							<p className="text-slate-700 font-medium text-lg !mb-0">{item}</p>
						</div>
					))}
				</div>
			</motion.section>

			{/* Replacing outdated files */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-slate-950 mb-6">Replacing outdated files</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden mb-8">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-[80px] text-slate-950 font-bold px-6">Step</TableHead>
								<TableHead className="text-slate-950 font-bold px-6">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Data Sources", icon: <Layout size={18} /> },
								{ step: "2", text: "Delete the outdated file", icon: <Trash2 size={18} /> },
								{ step: "3", text: "Upload the updated version", icon: <FileUp size={18} /> },
								{ step: "4", text: "Retrain", icon: <RefreshCcw size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
									<TableCell className="font-bold text-slate-950 px-6">{item.step}</TableCell>
									<TableCell className="text-slate-700 font-medium px-6">
										<div className="flex items-center gap-3">
											{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
												className: "text-slate-950 shrink-0",
											})}
											{item.text}
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="flex gap-4 items-center bg-gray-50 p-4 border-l-4 border-slate-950 rounded-r-lg">
					<Info size={20} className="text-slate-950 shrink-0" />
					<p className="text-slate-900 font-bold mb-0 italic">Avoid keeping both old and new versions.</p>
				</div>
			</motion.section>

			{/* Organizing content for better accuracy */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-slate-950 mb-4">Organizing content for better accuracy</h2>
				<p className="text-slate-700 text-lg mb-10 font-medium">Best practices:</p>
				<div className="space-y-4 mb-8 mt-10">
					{[
						"Use clear headings",
						"Avoid scanned image-only PDFs",
						"Keep one topic per document",
						"Remove duplicate content",
					].map((item, i) => (
						<div key={i} className="flex gap-4 items-center border-b border-slate-200 pb-4 last:border-0 px-2">
							<div className="w-2 h-2 rounded-full bg-gray-50 shrink-0" />
							<p className="text-slate-700 text-lg font-medium !mb-0">{item}</p>
						</div>
					))}
				</div>
				<div className="bg-gray-50 text-slate-950 p-6 rounded-xl flex items-center gap-4 border-l-4 border-slate-400">
					<Target size={24} className="text-slate-950 shrink-0 mb-4" />
					<p className="font-bold text-lg !mb-0">Structured content improves answer precision.</p>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="border-t border-slate-200 pt-12">
					<div className="flex items-start gap-4 mb-6">
						<AlertCircle className="text-slate-950 mt-2" size={24} />
						<div className="space-y-4">
							<h2 className="text-xl font-bold mb-0 text-slate-950">Important Notes or Limitations</h2>
							<p className="text-slate-700 text-lg leading-relaxed mb-0">
								Scanned PDFs without selectable text may not extract properly.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-slate-200 pt-12">
				<h3 className="text-lg font-bold text-slate-950">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Add Your Website for Training", slug: "add-website" },
						{ title: "Improving Answer Accuracy", slug: "improve-answers" },
						{ title: "Retraining and Updating Knowledge", slug: "retraining" },
					].map((article, i) => (
						<a
							key={i}
							href={`/help/${article.slug}`}
							className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all cursor-pointer group min-h-30 flex flex-col justify-between hover:shadow-slate-200/50"
						>
							<h4 className="text-sm text-slate-900 mb-3 group-hover:text-slate-950 font-bold transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-auto">
								View Guide <ArrowRight size={12} />
							</div>
						</a>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default UploadDocuments;
