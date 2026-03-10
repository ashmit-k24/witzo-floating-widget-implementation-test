"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Globe,
	MousePointer2,
	ArrowRight,
	CheckCircle2,
	Search,
	Unlink,
	ShieldCheck,
	Zap,
	FileText,
	Database,
	AlertCircle,
	ExternalLink,
	Lock,
	History,
	FileSearch,
	Layout,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const AddWebsite = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-slate-200 md:pb-6 mb-8">
				<h1 className="text-3xl font-bold text-slate-950 mb-3 tracking-tight">Add Your Website for Training</h1>
				<p className="text-slate-600 text-lg">
					Follow these steps to add your website URL in Data Sources, allowing Witzo to crawl and index your content for
					AI responses.
				</p>
			</motion.div>

			{/* Overview Section */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-4">Overview</h2>
				<p className="text-slate-700 leading-relaxed">
					Website scraping is the primary way Witzo builds your knowledge base. Once added, your pages are crawled,
					processed, and indexed for AI-powered Conversations. This process ensures your AI has the most up-to-date
					information directly from your site.
				</p>
			</motion.section>

			{/* Step-by-Step Guide */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6">Where to add URL</h2>
				<div className="border border-slate-200 rounded-lg overflow-hidden">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-[80px] text-slate-950 font-bold">Step</TableHead>
								<TableHead className="text-slate-950 font-bold">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Go to Dashboard → Data Sources", icon: <Layout size={18} /> },
								{ step: "2", text: "Click Add URL", icon: <MousePointer2 size={18} /> },
								{ step: "3", text: "Enter your website homepage URL", icon: <Globe size={18} /> },
								{ step: "4", text: "Click Save", icon: <CheckCircle2 size={18} /> },
								{ step: "5", text: "Start training", icon: <Zap size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
									<TableCell className="font-bold text-slate-950">{item.step}</TableCell>
									<TableCell className="text-slate-700 font-medium">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>

				<div className="mt-8 border-2 border-dashed border-slate-200 rounded-xl p-8 bg-slate-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 mb-4 shadow-sm">
						<span className="text-sm font-medium italic">Screenshot: Add website URL in Data Sources screen</span>
					</div>
					<p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
						UI REFERENCE: DATA SOURCES SCREEN
					</p>
				</div>
			</motion.section>

			{/* Data Processing Workflow */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6 flex items-center gap-2">
					<FileSearch size={22} className="text-slate-950" />
					How scraping works
				</h2>
				<div className="space-y-4">
					<p className="text-slate-700">Witzo automates the ingestion process through the following sequence:</p>
					<div className="border border-slate-200 rounded-lg overflow-hidden">
						<Table>
							<TableBody>
								{[
									{ text: "Discovers internal links within the same domain", icon: <Unlink size={16} /> },
									{ text: "Extracts readable text content", icon: <FileText size={16} /> },
									{ text: "Removes scripts and unnecessary code", icon: <ShieldCheck size={16} /> },
									{ text: "Breaks content into smaller chunks", icon: <Database size={16} /> },
									{ text: "Stores chunks for AI retrieval", icon: <Search size={16} /> },
								].map((step, i) => (
									<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
										<TableCell className="w-[50px]">
											<div className="w-7 h-7 rounded-full bg-gray-50 border border-slate-400 flex items-center justify-center text-black text-[12px] font-bold">
												{i + 1}
											</div>
										</TableCell>
										<TableCell className="text-slate-700 font-medium">{step.text}</TableCell>
										<TableCell className="w-[40px]">
											{React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, {
												className: "text-slate-950",
											})}
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
					<div className="bg-slate-50 p-4 border-l-4 border-slate-900 rounded-r-lg">
						<p className="text-slate-600 text-sm italic mb-0">
							This process enables retrieval-augmented generation (RAG), meaning answers are strictly based on your
							actual website content.
						</p>
					</div>
				</div>
			</motion.section>

			{/* Content Inclusion/Exclusion */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6">Content Guidelines</h2>
				<div className="grid md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden">
					<div className="bg-white p-6">
						<h3 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-4 flex items-center gap-2">
							<CheckCircle2 size={16} className="text-slate-900" />
							What gets included
						</h3>
						<ul className="space-y-3">
							{[
								"Public HTML pages",
								"Text inside headings and paragraphs",
								"FAQ sections",
								"Product descriptions",
								"Blog content",
								"Structured content (lists/tables)",
							].map((item, i) => (
								<li key={i} className="flex gap-4 text-slate-700 text-sm items-start">
									<div className="w-1.5 h-1.5 rounded-full bg-slate-950 mt-1.5 shrink-0" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</div>
					<div className="bg-slate-50 p-6">
						<h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
							<Unlink size={16} className="text-slate-900" />
							What gets skipped
						</h3>
						<ul className="space-y-3">
							{[
								"Password-protected pages",
								"Admin areas / Dashboards",
								"Non-text-heavy sections",
								"Pages blocked by robots.txt",
								"Files beyond size limits",
							].map((item, i) => (
								<li key={i} className="flex gap-4 text-slate-600 text-sm items-start">
									<div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</motion.section>

			{/* Limits and Notes */}
			<motion.section {...fadeInUp} className="mb-16">
				<div className="grid md:grid-cols-2 gap-12">
					<div>
						<h2 className="text-xl font-bold text-slate-950 mb-4">Crawl Limits</h2>
						<p className="text-slate-600 text-sm mb-6">Limits are determined by your active subscription plan.</p>
						<div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
							<Table>
								<TableHeader className="bg-slate-50">
									<TableRow>
										<TableHead className="text-slate-950 font-bold">Plan</TableHead>
										<TableHead className="text-slate-950 font-bold text-right">Page Limit</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{[
										{ plan: "Free", limit: "15 pages" },
										{ plan: "Basic", limit: "30 pages" },
										{ plan: "Enterprise", limit: "Unlimited" },
									].map((p, i) => (
										<TableRow key={i}>
											<TableCell className="font-bold text-slate-950">{p.plan}</TableCell>
											<TableCell className="text-right text-slate-700">{p.limit}</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</div>
					<div>
						<h2 className="text-xl font-bold text-slate-950 mb-4 flex items-center gap-2">
							<AlertCircle size={20} className="text-slate-950" />
							Important Notes
						</h2>
						<ul className="space-y-4">
							{[
								"Only public content is scraped by default.",
								"Large sites may take longer to process.",
								"Authenticated pages are not supported.",
								"JavaScript-heavy sites may have partial coverage.",
							].map((note, i) => (
								<li key={i} className="flex gap-3 items-start border-b border-slate-100 pb-3 last:border-0">
									<ArrowRight size={16} className="text-slate-950 mt-0.5 shrink-0" />
									<p className="text-slate-700 text-sm leading-relaxed mb-0">{note}</p>
								</li>
							))}
						</ul>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-slate-200 pt-12">
				<h3 className="text-lg font-bold text-slate-950">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Review and Manage Scraped Pages", slug: "manage-pages" },
						{ title: "Upload Documents", slug: "upload-documents" },
						{ title: "Retraining Knowledge", slug: "retraining" },
					].map((article, i) => (
						<div
							key={i}
							className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group"
						>
							<h4 className="text-sm text-slate-900 mb-3 group-hover:text-slate-950">{article.title}</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
								View Guide <ArrowRight size={12} />
							</div>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default AddWebsite;
