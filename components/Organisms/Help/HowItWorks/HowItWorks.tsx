"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
	UserPlus,
	Code,
	Globe,
	Database,
	MessageSquare,
	Activity,
	Users,
	LineChart,
	HelpCircle,
	AlertTriangle,
	RefreshCw,
	Info,
	Link as LinkIcon,
	Sparkles,
	CheckCircle2,
	ArrowRight,
} from "lucide-react";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const steps = [
	{
		icon: UserPlus,
		title: "Account Creation",
		description:
			"You create your account securely using Email OTP verification or Google login. You will be redirected to your personal dashboard where first-time users experience a guided setup flow.",
		color: "text-blue-500",
		bgColor: "bg-blue-50",
		borderColor: "border-blue-100",
	},
	{
		icon: Code,
		title: "Widget Creation",
		description:
			"Inside the dashboard, a unique widget key is instantly generated. This key connects your website to your Witzo account, validates usage and plan limits, and securely routes conversations to your knowledge base.",
		color: "text-indigo-500",
		bgColor: "bg-indigo-50",
		borderColor: "border-indigo-100",
	},
	{
		icon: Globe,
		title: "Website Scraping",
		description:
			"Add a website in Dashboard → Data Sources, and Witzo immediately starts crawling from your submitted URL. It intelligently discovers internal links, extracts readable text content, and filters out unsupported pages.",
		color: "text-purple-500",
		bgColor: "bg-purple-50",
		borderColor: "border-purple-100",
	},
	{
		icon: Database,
		title: "Content Chunking & Indexing",
		description:
			"After scraping, content is broken into smaller semantic chunks. Each chunk is converted into vector embeddings and indexed for Retrieval-Augmented Generation (RAG).",
		color: "text-fuchsia-500",
		bgColor: "bg-fuchsia-50",
		borderColor: "border-fuchsia-100",
	},
	{
		icon: MessageSquare,
		title: "AI Response Generation",
		description:
			"When a visitor asks a question, the message hits the public chat endpoint. Relevant knowledge chunks are retrieved instantly, and the AI generates a highly contextual and accurate response grounded in your trained data.",
		color: "text-rose-500",
		bgColor: "bg-rose-50",
		borderColor: "border-rose-100",
	},
	{
		icon: Activity,
		title: "Usage Tracking",
		description:
			"Each successful conversation seamlessly deducts from your monthly limit while updating usage records and logging session context in real-time.",
		color: "text-orange-500",
		bgColor: "bg-orange-50",
		borderColor: "border-orange-100",
	},
	{
		icon: Users,
		title: "Lead Extraction",
		description:
			"If a visitor shares contact details, a lead record is automatically created with the chat summary attached. The fallback lead form ensures you never miss a lead, even if your conversation limit is reached.",
		color: "text-amber-500",
		bgColor: "bg-amber-50",
		borderColor: "border-amber-100",
	},
	{
		icon: LineChart,
		title: "Analytics & Insights",
		description:
			"Track total conversations, analyze usage trends, monitor lead activity, and review rating metrics directly in your Dashboard Analytics.",
		color: "text-emerald-500",
		bgColor: "bg-emerald-50",
		borderColor: "border-emerald-100",
	},
];

const HowItWorks = () => {
	return (
		<div className="max-w-[1100px] mx-auto pb-32">
			{/* Header */}
			<motion.div {...fadeInUp} className="mb-10 text-left max-w-3xl border-b border-gray-100 pb-6">
				<h1 className="section-title-h1 text-[#0f172a]">How Witzo Works</h1>
				<p className="text-xl text-gray-600 leading-relaxed font-normal">
					Understand what happens from signup to AI response, usage tracking, and lead capture. Every step is
					transparent, tracked, and validated.
				</p>
			</motion.div>

			{/* Premium Documentation Steps List */}
			<div className="mb-24">
				<h2 className="text-2xl font-bold text-gray-900 mb-10">Step-by-Step Flow</h2>

				<div className="relative space-y-12 mt-10">
					{/* Connecting Line */}
					<div className="absolute top-4 bottom-4 left-5 w-px bg-gray-200" />

					{steps.map((step, index) => {
						const Icon = step.icon;
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true, margin: "-50px" }}
								transition={{ duration: 0.5, delay: index * 0.05 }}
								className="flex gap-6 group relative z-10"
							>
								<div className="shrink-0 pt-1 relative z-20">
									<div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 group-hover:bg-gray-50 group-hover:text-gray-900 transition-colors shadow-sm">
										<Icon className="w-5 h-5" />
									</div>
								</div>
								<div>
									<div className="flex items-baseline gap-3 mb-2">
										<h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
									</div>
									<p className="text-gray-600 leading-relaxed text-lg">{step.description}</p>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>

			{/* Deep Dive Sections */}
			<div className="space-y-16 mb-24">
				<div className="border-t border-gray-100 pt-16">
					<h2 className="text-2xl font-bold text-gray-900 mb-10">Technical Details</h2>
				</div>

				{/* Ask a Question */}
				<motion.div
					{...fadeInUp}
					className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm relative overflow-hidden group transition-colors"
				>
					<div className="flex items-center gap-4 mb-6">
						<div className="p-2.5 bg-gray-50 text-gray-700 rounded-lg border border-gray-200">
							<HelpCircle className="w-6 h-6" />
						</div>
						<h3 className="text-xl font-bold text-gray-900">Visitor Asks a Question</h3>
					</div>

					<div className="space-y-3 mb-8">
						{[
							"Widget sends message to Witzo backend",
							"System verifies widget key & plan limits",
							"Knowledge retrieval system fetches chunks",
							"AI generates grounded, contextual answer",
							"Usage is securely recorded in the database",
							"Response appears seamlessly in the widget",
						].map((text, i) => (
							<div key={i} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
								<CheckCircle2 className="w-4 h-4 text-gray-500 shrink-0" />
								<span className="text-gray-700 text-sm">{text}</span>
							</div>
						))}
					</div>

					<div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-start gap-3">
						<Info className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
						<p className="text-gray-600 text-sm leading-relaxed">
							<strong className="text-gray-900">Limit Exceeded?</strong> Chat is blocked. The fallback lead form will
							seamlessly appear if your plan supports it (Basic/Enterprise).
						</p>
					</div>
				</motion.div>

				<div className="grid md:grid-cols-2 gap-8">
					{/* Limit Reached */}
					<motion.div
						{...fadeInUp}
						className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm transition-colors"
					>
						<div className="flex items-center gap-3 mb-6">
							<div className="p-2 bg-gray-50 text-gray-700 rounded-lg border border-gray-200">
								<AlertTriangle className="w-5 h-5" />
							</div>
							<h3 className="text-lg font-bold text-gray-900">Conversation Limits</h3>
						</div>
						<ul className="space-y-3 mb-6 text-sm text-gray-600">
							<li className="flex items-start gap-2">
								<span className="text-gray-400 mt-0.5">•</span> New chat requests are automatically blocked
							</li>
							<li className="flex items-start gap-2">
								<span className="text-gray-400 mt-0.5">•</span> A clean limit response is returned to the user
							</li>
							<li className="flex items-start gap-2">
								<span className="text-gray-400 mt-0.5">•</span> Reset date metadata is included in the response
							</li>
							<li className="flex items-start gap-2">
								<span className="text-gray-400 mt-0.5">•</span> Fallback lead form is triggered (if enabled on plan)
							</li>
						</ul>
					</motion.div>

					{/* Retraining */}
					<motion.div
						{...fadeInUp}
						className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm transition-colors h-full"
					>
						<div className="flex items-center gap-3 mb-6">
							<div className="p-2 bg-gray-50 text-gray-700 rounded-lg border border-gray-200">
								<RefreshCw className="w-5 h-5" />
							</div>
							<h3 className="text-lg font-bold text-gray-900">Data Retraining</h3>
						</div>
						<p className="text-sm text-gray-600 mb-6">
							If your website changes, navigate to Dashboard → Data Sources, update URLs, and click retrain.
						</p>
						<div className="grid grid-cols-2 gap-2">
							{["Re-scrapes content", "Re-chunks data", "Rebuilds index", "Replaces knowledge"].map((item, i) => (
								<div
									key={i}
									className="bg-gray-50 p-2 rounded-lg border border-gray-100 text-xs text-gray-700 font-medium text-center"
								>
									{item}
								</div>
							))}
						</div>
					</motion.div>
				</div>
			</div>

			{/* Documentation Footer */}
			<motion.div {...fadeInUp} className="border-t border-gray-200 pt-16 grid md:grid-cols-2 gap-12">
				{/* Important Notes */}
				<div>
					<div className="flex items-center gap-2 mb-6">
						<Info className="w-5 h-5 text-gray-900" />
						<h3 className="text-lg font-bold text-gray-900">Important Notes</h3>
					</div>
					<ul className="space-y-3">
						{[
							"Private or password-protected pages are not scraped by default.",
							"Multilingual support quality depends entirely on your source content.",
							"Custom AI tone configuration is not currently available in the dashboard.",
							"Native CRM integration is available exclusively on Enterprise plans.",
						].map((note, index) => (
							<li key={index} className="flex gap-3 text-sm text-gray-600">
								<span className="text-gray-400 mt-0.5">•</span>
								<span>{note}</span>
							</li>
						))}
					</ul>
				</div>

				{/* Related Articles */}
				<div>
					<div className="flex items-center gap-2 mb-6">
						<LinkIcon className="w-5 h-5 text-gray-900" />
						<h3 className="text-lg font-bold text-gray-900">Documentation Links</h3>
					</div>
					<div className="space-y-3">
						{[
							{ title: "What Is Witzo AI Agent?", href: "/help/what-is-witzo" },
							{ title: "Add Your Website and Train Your Agent", href: "/help/add-website" },
							{ title: "Understanding Plans and Limits", href: "/help/plans-and-limits" },
						].map((article, index) => (
							<Link
								key={index}
								href={article.href}
								className="group flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
							>
								<span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{article.title}</span>
								<ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-900 transition-colors" />
							</Link>
						))}
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default HowItWorks;
