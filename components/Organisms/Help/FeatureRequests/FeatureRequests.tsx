"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	MessageSquare,
	MousePointer2,
	CheckCircle2,
	ArrowRight,
	AlertCircle,
	TrendingUp,
	Zap,
	Layout,
	Globe,
	Search,
	UserPlus,
	Star,
	ShieldCheck,
} from "lucide-react";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const FeatureRequests = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 pb-8">
				<h1 className="section-title-h1 mb-3">Submit Feature Requests</h1>
				<p className="text-gray-600 text-lg leading-relaxed !mb-0">
					You can submit feature requests directly from the Feedback tab in your dashboard.
				</p>
			</motion.div>

			{/* How to Submit */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">How to Submit a Feature Request</h2>
				<div className="space-y-8">
					<p className="text-sm font-medium text-black mb-2 flex items-center gap-2">
						<MousePointer2 size={16} />
						Go to: Dashboard → Feedback
					</p>

					<div className="space-y-4">
						{["Open the Feedback tab.", "Enter your feature request details.", "Submit the form."].map((step, i) => (
							<div key={i} className="flex gap-4 items-center">
								<div className="flex items-center justify-center w-6 h-6 rounded-full bg-black/50 text-white text-[10px] font-bold shrink-0">
									{i + 1}
								</div>
								<p className="!mb-0 text-gray-700 leading-relaxed font-medium">{step}</p>
							</div>
						))}
					</div>

					{/* Screenshot Placeholder */}
					<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
						<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4">
							<span className="text-sm font-medium italic px-6 text-center">
								Witzo dashboard feedback form for feature requests
							</span>
						</div>
						<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
							UI REFERENCE: FEEDBACK TAB INSIDE DASHBOARD
						</p>
					</div>
				</div>
			</motion.section>

			{/* How Requests Are Reviewed */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">How Requests Are Reviewed</h2>
				<div className="space-y-8">
					<p className="text-gray-700 font-medium">Feature requests are reviewed based on:</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
						{[
							{ text: "Frequency of demand", icon: <TrendingUp size={16} /> },
							{ text: "Impact across plans", icon: <ShieldCheck size={16} /> },
							{ text: "Technical feasibility", icon: <Zap size={16} /> },
							{ text: "Alignment with product direction", icon: <Star size={16} /> },
						].map((item, i) => (
							<div key={i} className="flex items-center gap-4 ">
								<div className="text-black">{item.icon}</div>
								<span className="text-sm font-medium text-black">{item.text}</span>
							</div>
						))}
					</div>

					<div className="space-y-4 pt-4">
						<p className="text-gray-700 font-medium">Requests are categorized internally into:</p>
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
							{["In progress", "Planned", "Under consideration"].map((cat, i) => (
								<div key={i} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-100 rounded-md">
									<CheckCircle2 size={14} className="text-black" />
									<span className="text-xs font-bold text-black uppercase tracking-wider">{cat}</span>
								</div>
							))}
						</div>
						<p className="text-gray-600 italic text-sm mt-2">Not all requests are guaranteed implementation.</p>
					</div>
				</div>
			</motion.section>

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="p-8 bg-amber-50 rounded-2xl border border-amber-200/90">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-1 shrink-0" size={24} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes or Limitations</h2>
					</div>
					<ul className="space-y-4">
						{[
							"Submitting a request does not confirm feature approval.",
							"Roadmap decisions are based on overall product priorities.",
							"There is no public voting system currently.",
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
						{ title: "Feature Roadmap", slug: "roadmap", icon: <TrendingUp size={18} /> },
						{ title: "CRM Integrations (Enterprise)", slug: "crm-integration", icon: <Search size={18} /> },
						{ title: "Multi-Language Support", slug: "multi-language", icon: <Globe size={18} /> },
					].map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<h4 className="text-base text-gray-900 mb-4 group-hover:text-black font-medium transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
								View Guide <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
							</div>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default FeatureRequests;
