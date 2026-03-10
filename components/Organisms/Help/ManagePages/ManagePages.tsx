"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Search,
	MousePointer2,
	ArrowRight,
	CheckCircle2,
	Trash2,
	RefreshCcw,
	AlertCircle,
	ShieldAlert,
	FileText,
	FileWarning,
	Database,
	Layout,
	Globe,
	Zap,
	History,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const ManagePages = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-slate-200 md:pb-6 mb-8">
				<h1 className="text-3xl font-bold text-slate-950 mb-3 tracking-tight">Review and Manage Scraped Pages</h1>
				<p className="text-slate-600 text-lg">
					View, remove, and control which scraped pages are included in your knowledge base.
				</p>
			</motion.div>

			{/* Viewing discovered pages */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6">Viewing discovered pages</h2>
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
								{ step: "2", text: "Click your website source", icon: <Globe size={18} /> },
								{ step: "3", text: "View the list of discovered pages", icon: <Search size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
									<TableCell className="font-bold text-slate-950">{item.step}</TableCell>
									<TableCell className="text-slate-700 font-medium">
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
				<div className="mt-8 border-2 border-dashed border-slate-200 rounded-xl p-8 bg-slate-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 mb-4 shadow-sm">
						<span className="text-sm font-medium italic px-6 text-center">
							Scraped pages list showing URLs and selection options (Screenshot: List of discovered website pages in
							Data Sources)
						</span>
					</div>
					<p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">
						UI REFERENCE: DATA SOURCES DISCOVERY
					</p>
				</div>
				<p className="mt-6 text-slate-700 font-medium">Each page listed is currently part of your training data.</p>
			</motion.section>

			{/* Removing unwanted pages */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6">Removing unwanted pages</h2>
				<div className="border border-slate-200 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Select the page you want to remove", icon: <MousePointer2 size={16} /> },
								{ text: "Click Delete", icon: <Trash2 size={16} /> },
								{ text: "Confirm removal", icon: <CheckCircle2 size={16} /> },
								{ text: "Retrain the source", icon: <RefreshCcw size={16} /> },
							].map((step, i) => (
								<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<div className="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
											{i + 1}
										</div>
									</TableCell>
									<TableCell className="text-slate-700 font-medium">
										<div className="flex items-center gap-3">
											{React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, {
												className: "text-slate-950 shrink-0",
											})}
											{step.text}
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="mt-6 flex gap-3 p-4 bg-gray-50 border-l-4 border-slate-900 rounded-r-lg">
					<AlertCircle size={18} className="text-white mt-0.5 shrink-0" />
					<p className="!mb-0 text-white text-sm font-medium">Pages removed will no longer be used for AI responses.</p>
				</div>
			</motion.section>

			{/* Why excluding legal pages improves answers */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6 font-primary">
					Why excluding legal pages improves answers
				</h2>
				<div className="grid md:grid-cols-2 gap-12 bg-slate-50 border border-slate-200 rounded-xl p-8">
					<div className="space-y-6">
						<p className="text-slate-700 text-lg">Legal pages like:</p>
						<div className="flex flex-wrap gap-2">
							{["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map((item, i) => (
								<div
									key={i}
									className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-950 font-bold text-sm shadow-sm"
								>
									{item}
								</div>
							))}
						</div>
						<p className="text-slate-700 text-lg">contain repetitive legal language.</p>
					</div>
					<div className="space-y-6 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-200 pt-8 md:pt-0 md:pl-12">
						<div className="flex gap-4">
							<div className="w-2 h-2 rounded-full bg-slate-950 mt-2.5 shrink-0" />
							<p className="text-slate-700 text-lg !mb-0 font-medium">This can introduce noise into AI answers.</p>
						</div>
						<div className="flex gap-4">
							<div className="w-2 h-2 rounded-full bg-slate-950 mt-2.5 shrink-0" />
							<p className="text-slate-950 text-lg !mb-0 font-bold">
								Removing them improves clarity and reduces irrelevant responses.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Retraining after removal */}
			<motion.section {...fadeInUp} className="mb-16">
				<h2 className="text-xl font-bold text-slate-950 mb-6 flex items-center gap-3">
					<RefreshCcw size={22} className="text-slate-950" />
					Retraining after removal
				</h2>
				<div className="space-y-6">
					<p className="text-slate-700 text-lg">After removing pages:</p>
					<div className="border border-slate-200 rounded-lg overflow-hidden">
						<Table>
							<TableBody>
								{[
									{ text: "Click Retrain", icon: <RefreshCcw size={18} /> },
									{ text: "Wait for processing to complete", icon: <History size={18} /> },
								].map((step, i) => (
									<TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
										<TableCell className="w-[50px]">
											<div className="w-6 h-6 rounded-full  border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
												{i + 1}
											</div>
										</TableCell>
										<TableCell className="text-slate-700 font-medium">
											<div className="flex items-center gap-3">
												{React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, {
													className: "text-slate-950 shrink-0",
												})}
												{step.text}
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
					<div className="bg-gray-50 p-4 border-l-4 border-slate-900 rounded-r-lg">
						<p className="text-white text-sm italic mb-0 font-medium">Retraining updates the indexed knowledge base.</p>
					</div>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="mb-16">
				<div className="border-t border-slate-200 pt-12">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-slate-950 mt-2" size={24} />
						<h2 className="text-xl font-bold mb-0 text-slate-950">Important Notes or Limitations</h2>
					</div>
					<div className="flex gap-4 items-center border-b border-slate-100 pb-4 last:border-0">
						<ArrowRight size={18} className="text-slate-950 shrink-0" />
						<p className="!mb-0 text-slate-700 text-lg leading-relaxed">
							Changes do not reflect immediately until retraining completes.
						</p>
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
						{ title: "Retraining Knowledge", slug: "retraining" },
					].map((article, i) => (
						<div
							key={i}
							className="p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group min-h-30"
						>
							<h4 className="text-sm text-slate-900 mb-3 group-hover:text-slate-950 font-medium">{article.title}</h4>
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

export default ManagePages;
