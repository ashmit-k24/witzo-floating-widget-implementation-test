"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Clock,
	Calendar,
	Search,
	ArrowRight,
	AlertCircle,
	Layout,
	ShieldCheck,
	Settings2,
	CheckCircle2,
	Zap,
	TrendingUp,
	MessageSquare,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const RoadMap = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Feature Roadmap</h1>
				<p className="text-gray-600 text-lg leading-relaxed">
					Witzo organizes its roadmap into In Progress, Planned, and Under Consideration categories.
				</p>
			</motion.div>

			{/* In Progress */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="flex items-center gap-3 mb-6">
					<div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
						<TrendingUp size={20} className="text-blue-700" />
					</div>
					<h2 className="text-xl font-bold text-black !mb-0">In Progress</h2>
				</div>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed font-medium">
						Features actively being implemented or stabilized.
					</p>
					<div className="space-y-3 pl-4 border-l-2 border-blue-200">
						<p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Examples may include:</p>
						{["Dashboard refinements", "Usage tracking improvements", "Widget performance optimizations"].map(
							(item, i) => (
								<div key={i} className="flex items-center gap-3 py-1">
									<CheckCircle2 size={16} className="text-blue-600 shrink-0" />
									<span className="text-sm font-bold text-black">{item}</span>
								</div>
							),
						)}
					</div>
					<p className="text-gray-600 italic text-sm mt-4">
						Only features already under active development fall into this category.
					</p>
				</div>
			</motion.section>

			{/* Planned */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="flex items-center gap-3 mb-6">
					<div className="p-2 bg-emerald-50 rounded-lg border border-emerald-100">
						<Calendar size={20} className="text-emerald-700" />
					</div>
					<h2 className="text-xl font-bold text-black !mb-0">Planned</h2>
				</div>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed font-medium">
						Features defined internally but not yet implemented in the dashboard.
					</p>
					<div className="space-y-3 pl-4 border-l-2 border-emerald-200">
						<p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Examples may include:</p>
						{["Extended analytics views", "Enhanced plan management flows", "Improved retraining controls"].map(
							(item, i) => (
								<div key={i} className="flex items-center gap-3 py-1">
									<Clock size={16} className="text-emerald-600 shrink-0" />
									<span className="text-sm font-bold text-black">{item}</span>
								</div>
							),
						)}
					</div>
					<p className="text-gray-600 italic text-sm mt-4">
						Planned features have internal scope but are not currently accessible in the UI.
					</p>
				</div>
			</motion.section>

			{/* Under Consideration */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="flex items-center gap-3 mb-6">
					<div className="p-2 bg-purple-50 rounded-lg border border-purple-100">
						<Search size={20} className="text-purple-700" />
					</div>
					<h2 className="text-xl font-bold text-black !mb-0">Under Consideration</h2>
				</div>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed font-medium">Features being evaluated based on:</p>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
						{[
							{ text: "User demand", icon: <MessageSquare size={16} /> },
							{ text: "Technical feasibility", icon: <Settings2 size={16} /> },
							{ text: "Business alignment", icon: <Zap size={16} /> },
						].map((item, i) => (
							<div
								key={i}
								className="p-4 bg-gray-50 border border-gray-200/90 rounded-xl flex items-center gap-3 hover:bg-white transition-colors"
							>
								<div className="text-purple-700">{item.icon}</div>
								<span className="text-sm font-bold text-black">{item.text}</span>
							</div>
						))}
					</div>
					<p className="text-gray-600 italic text-sm mt-4">These features are not committed for release.</p>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="p-8 bg-amber-50 rounded-2xl border border-amber-200/90">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-1 shrink-0" size={24} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes or Limitations</h2>
					</div>
					<ul className="space-y-4">
						{[
							"Only officially confirmed roadmap items should be published.",
							"Do not assume feature availability.",
							"If a feature is not visible in the dashboard, it is not currently available to users.",
						].map((note, i) => (
							<li key={i} className="flex gap-4 items-start">
								<ArrowRight size={18} className="text-amber-700 shrink-0 mt-0.5" />
								<p className="!mb-0 leading-relaxed text-black text-sm font-medium">{note}</p>
							</li>
						))}
					</ul>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "Submit Feature Requests", slug: "feature-requests", icon: <MessageSquare size={18} /> },
						{ title: "Understanding Plans and Limits", slug: "usage-limits", icon: <ShieldCheck size={18} /> },
						{ title: "Dashboard Overview", slug: "overview", icon: <Layout size={18} /> },
					].map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<Link href={`/help/${article.slug}`}>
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

export default RoadMap;
