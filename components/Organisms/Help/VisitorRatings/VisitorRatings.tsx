"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ThumbsUp,
	ThumbsDown,
	Activity,
	Search,
	Brain,
	ShieldAlert,
	Ban,
	Clock,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	LineChart,
	Database,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const VisitorRatings = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Visitor Ratings and Feedback</h1>
				<p className="text-gray-600 text-lg">Track visitor satisfaction using thumbs up and thumbs down responses.</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					Visitors can rate AI responses using a simple thumbs up/down system. Ratings help you understand response
					quality and improve training.
				</p>
			</motion.section>

			{/* Thumbs Up / Down System */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Thumbs Up / Down System</h2>
				<p className="text-gray-700 mb-4">After a response, visitors can:</p>
				<ul className="space-y-1 mb-6">
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<ThumbsUp size={16} className="text-gray-700 shrink-0" />
						Thumbs up
					</li>
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<ThumbsDown size={16} className="text-gray-700 shrink-0" />
						Thumbs down
					</li>
				</ul>
				<p className="text-gray-700 leading-relaxed font-medium">
					Ratings are submitted via a public rating endpoint tied to the session.
				</p>
			</motion.section>

			{/* How Ratings Are Tracked */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">How Ratings Are Tracked</h2>
				<p className="text-gray-700 mb-4">Ratings are stored per conversation session.</p>
				<p className="text-gray-700 font-medium mb-4">You can:</p>
				<ul className="space-y-1 mb-6">
					{[
						{ text: "Monitor rating trends", icon: <LineChart size={16} /> },
						{ text: "Identify negative feedback", icon: <Search size={16} /> },
						{ text: "Improve Data Sources if accuracy drops", icon: <Database size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<p className="text-gray-700 leading-relaxed">
					Ratings do not alter answers automatically. They serve as feedback signals.
				</p>
			</motion.section>

			{/* Plan Gating */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Plan Gating</h2>
				<div className="p-6 bg-gray-50 border border-gray-200/90 rounded-2xl">
					<div className="flex items-start gap-3 mb-4">
						<ShieldAlert className="text-gray-700 mt-1 shrink-0" size={20} />
						<h3 className="text-lg font-bold text-black !mb-0">Plan Restriction</h3>
					</div>
					<ul className="space-y-1">
						{[
							{ plan: "Free", status: "Not available" },
							{ plan: "Basic", status: "Available" },
							{ plan: "Enterprise", status: "Available" },
						].map((item, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium"
							>
								<span className="font-bold text-black w-24">{item.plan}:</span>
								{item.status}
							</li>
						))}
					</ul>
					<p className="mt-4 text-xs text-gray-500 italic mb-0">(See capability flags in Witzo Desc)</p>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-1 shrink-0" size={20} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes or Limitations</h2>
					</div>
					<ul className="space-y-1 bg-white/50 rounded-xl border border-amber-200 overflow-hidden mb-6 p-2">
						{[
							"No detailed comment box currently included",
							"Ratings are session-based",
							"No automated retraining triggered by ratings",
						].map((note, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium"
							>
								<ArrowRight size={16} className="text-gray-700 shrink-0" />
								{note}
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
						{ title: "Understanding Analytics Dashboard", slug: "overview" },
						{ title: "Retraining Your AI", slug: "retrain-ai" },
						{ title: "Data Sources Overview", slug: "manage-pages" },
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

export default VisitorRatings;
