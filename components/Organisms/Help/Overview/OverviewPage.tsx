"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Bot,
	Globe,
	FileText,
	Zap,
	Users,
	Target,
	ShieldCheck,
	Layers,
	BarChart3,
	AlertCircle,
	MessageSquare,
	Sparkles,
	CheckCircle2,
	ArrowRight,
} from "lucide-react";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

const fadeInUp = {
	initial: { opacity: 0, y: 30 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.6 },
};

const OverviewPage = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className=" border-b border-slate-100 pb-12 mb-12" id="overview">
				<h1 className="section-title-h1">What Is Witzo AI Agent?</h1>
				<h4 className="font-semibold text-slate-900 mb-2">One-Line Summary</h4>
				<p>
					Witzo is an AI chat agent trained on your website and documents, designed to automate support and capture
					leads directly on your site.
				</p>
			</motion.div>

			{/* Overview Section - Split Layout */}
			<motion.section {...fadeInUp} className="section-space grid md:grid-cols-[1fr_2fr] gap-12 items-start">
				<div>
					<div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
						<Bot size={28} />
					</div>
					<h2>Overview</h2>
				</div>
				<div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 shadow-sm/5">
					<p className="mb-4">
						Witzo is an AI-powered chat assistant that learns from your business content. Instead of responding with
						prewritten scripts, it answers questions using your website pages and uploaded documents.
					</p>
					<p>
						It is built for businesses that want intelligent, context-aware conversations without building a complex AI
						system from scratch.
					</p>
				</div>
			</motion.section>

			{/* What Witzo Does */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="flex items-center gap-4 mb-8">
					<div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
						<Layers size={20} />
					</div>
					<h2>What Witzo Does</h2>
				</div>

				<p className="mb-8">Witzo trains on your business content using two Data Sources:</p>

				<div className="grid md:grid-cols-2 gap-8 mb-12">
					<div className="p-6 border-l-4 border-indigo-400 bg-white shadow-sm rounded-r-2xl">
						<h3 className="flex items-center gap-2">
							<Globe size={18} className="text-indigo-400" />
							Website pages
						</h3>
						<p className="!mb-0 text-slate-600">via URL scraping</p>
					</div>
					<div className="p-6 border-l-4 border-purple-400 bg-white shadow-sm rounded-r-2xl">
						<h3 className="flex items-center gap-2">
							<FileText size={18} className="text-purple-400" />
							Uploaded documents
						</h3>
						<p className="!mb-0 text-slate-600">PDF, DOC, DOCX, CSV, XLS, XLSX, TXT</p>
					</div>
				</div>

				<div className="bg-white border border-slate-200 p-10 rounded-[40px] shadow-sm relative overflow-hidden">
					<div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 blur-[100px] -mr-32 -mt-32" />
					<h3 className="text-black mb-4">Retrieval-Augmented Generation (RAG)</h3>
					<p className="text-slate-600 mb-8">
						After training, the AI retrieves relevant content and generates answers using a Retrieval-Augmented
						Generation (RAG) pipeline.
					</p>

					<div className="space-y-6 mb-12">
						<p className="font-semibold text-slate-800">When a visitor asks a question:</p>
						<ul className="space-y-4 list-none p-0">
							{[
								"The message is sent to Witzo’s chat pipeline.",
								"Relevant content is retrieved from indexed data.",
								"The AI generates a context-aware response.",
								"The conversation is tracked in your dashboard.",
							].map((step, i) => (
								<li key={i} className="flex gap-4 items-center">
									<div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 text-sm font-bold">
										{i + 1}
									</div>
									<p className="!mb-0 text-slate-600">{step}</p>
								</li>
							))}
						</ul>
					</div>

					<div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
						<p className="italic text-slate-700 !mb-0">
							This means responses are based on your business data, not generic chatbot scripts.
						</p>
					</div>
				</div>
			</motion.section>

			{/* Comparison */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="grid md:grid-cols-2 gap-16">
					<div className="space-y-6">
						<div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
							<AlertCircle size={20} />
						</div>
						<h2>Traditional Chatbots</h2>
						<ul className="space-y-4 list-none p-0">
							{[
								"Use fixed decision trees",
								"Depend on manually created Q&A pairs",
								"Break when users ask unexpected questions",
								"Require constant manual updating",
							].map((item, i) => (
								<li key={i} className="flex gap-3 text-slate-600">
									<CheckCircle2 size={18} className="text-slate-300 shrink-0 mt-1" />
									<span>{item}</span>
								</li>
							))}
						</ul>
					</div>

					<div className="space-y-6 bg-slate-50 p-8 rounded-[32px] border border-slate-100">
						<div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
							<Image src={IMAGE_URLS.WITZO_LOGO} alt="Witzo Logo" width={20} height={20} />
						</div>
						<h2>How Witzo Differs</h2>
						<p className="text-slate-600">Witzo works differently.</p>
						<div className="space-y-8 mt-6">
							{[
								{
									title: "1. No Decision Trees",
									desc: "Witzo does not rely on predefined flows. It retrieves content dynamically based on the visitor’s query.",
								},
								{
									title: "2. Context-Aware Responses",
									desc: "Instead of matching keywords, Witzo understands intent and retrieves the most relevant content chunk.",
								},
								{
									title: "3. Continuous Learning Model",
									desc: "When you update your website or upload new documents, you can retrain your Data Sources. The AI then uses the updated information.",
								},
								{
									title: "4. Usage-Controlled AI",
									desc: "Each interaction is tracked as a conversation. Limits are enforced based on your plan configuration. This ensures predictable usage and billing behavior.",
								},
							].map((item, i) => (
								<div key={i} className="flex gap-4">
									<div>
										<h4 className="text-blue-700">{item.title}</h4>
										<p className="text-slate-600 !mb-0">{item.desc}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</motion.section>

			{/* Who It Is For */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="text-center mb-12">
					<div className="inline-flex p-3 rounded-2xl bg-blue-50 text-blue-600 mb-6">
						<Users size={32} />
					</div>
					<h2>Who It Is For</h2>
					<p className="max-w-2xl mx-auto">Witzo is designed for:</p>
				</div>

				<div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
					{[
						"SaaS companies",
						"Service-based businesses",
						"E-commerce brands",
						"Agencies",
						"Educational platforms",
						"Industrial and B2B companies",
					].map((tag, i) => (
						<div
							key={i}
							className="px-6 py-4 rounded-2xl shadow bg-white hover:border-blue-200 hover:shadow-sm transition-all text-center"
						>
							<p className="!mb-0 font-medium text-slate-700">{tag}</p>
						</div>
					))}
				</div>

				<div className="bg-indigo-50/50 p-8 rounded-[32px] border border-indigo-100">
					<p className="font-semibold text-indigo-900 mb-4">It is suitable for teams that:</p>
					<ul className="grid md:grid-cols-2 gap-4 list-none p-0">
						{[
							"Receive repetitive customer questions",
							"Want to automate first-level support",
							"Need better lead qualification",
							"Want an AI assistant trained on real business data",
						].map((item, i) => (
							<li key={i} className="flex gap-3 text-slate-700">
								<CheckCircle2 size={18} className="text-indigo-400 shrink-0 mt-1" />
								<span>{item}</span>
							</li>
						))}
					</ul>
					<p className="mt-6 text-indigo-800 font-medium">No technical AI knowledge is required.</p>
				</div>
			</motion.section>

			{/* Core Use Cases */}
			<motion.section {...fadeInUp} className="section-space" id="capabilities">
				<h2>Core Use Cases</h2>
				<div className="grid md:grid-cols-1 gap-8 mt-8">
					{/* Lead Capture */}
					<div className="p-8 rounded-[32px] border border-slate-100 bg-white space-y-4 shadow-sm">
						<h3 className="flex items-center gap-3">
							<Target className="text-emerald-600" size={24} />
							Lead Capture
						</h3>
						<p className="text-slate-600">Witzo can collect visitor contact information during conversations.</p>
						<p className="text-slate-700 font-medium">On Basic, Standard, and Enterprise plans:</p>
						<ul className="grid md:grid-cols-2 gap-4 list-none p-0 ml-4">
							{[
								"Plan Restriction: Available on Basic, Standard, and Enterprise plans.",
								"Fallback lead form activates when limits are reached.",
								"Leads are stored inside the Leads dashboard.",
								"Auto follow-up email can be triggered.",
							].map((item, i) => (
								<li key={i} className="flex gap-3 text-sm text-slate-600 italic">
									<ArrowRight size={14} className="mt-1 shrink-0 text-amber-500" />
									<span>{item}</span>
								</li>
							))}
						</ul>
						<p className="text-slate-700 border-t border-slate-50 pt-4">
							This turns conversations into actionable opportunities.
						</p>
					</div>

					{/* Support Automation */}
					<div className="p-8 rounded-[32px] border border-slate-100 bg-white space-y-4 shadow-sm">
						<h3 className="flex items-center gap-3">
							<MessageSquare className="text-orange-600" size={24} />
							Support Automation
						</h3>
						<p className="text-slate-600">Witzo answers:</p>
						<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
							{["Product questions", "Pricing questions", "Policy questions", "Technical FAQs", "Service details"].map(
								(item, i) => (
									<div
										key={i}
										className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 text-sm text-orange-900"
									>
										{item}
									</div>
								),
							)}
						</div>
						<p className="text-slate-600 mt-4">This reduces manual support workload.</p>
						<p className="text-slate-600">
							Instead of sending users to static FAQ pages, the AI provides direct answers.
						</p>
					</div>

					{/* FAQ Automation */}
					<div className="p-8 rounded-[32px] border border-slate-100 bg-white space-y-4 shadow-sm">
						<h3 className="flex items-center gap-3">
							<Zap className="text-blue-600" size={24} />
							FAQ Automation
						</h3>
						<p className="text-slate-600">Instead of building a large FAQ page manually:</p>
						<ul className="space-y-3 list-none p-0 ml-4">
							<li className="flex gap-2 text-slate-600">
								<CheckCircle2 size={16} className="text-blue-400 mt-1" />
								<span>Add your website to Data Sources.</span>
							</li>
							<li className="flex gap-2 text-slate-600">
								<CheckCircle2 size={16} className="text-blue-400 mt-1" />
								<span>Upload your documentation.</span>
							</li>
							<li className="flex gap-2 text-slate-600">
								<CheckCircle2 size={16} className="text-blue-400 mt-1" />
								<span>Retrain the AI.</span>
							</li>
						</ul>
						<p className="text-slate-600">
							Witzo automatically uses this information to respond to common queries. No manual Q&A configuration is
							required.
						</p>
					</div>

					{/* Sales Assistance */}
					<div className="p-8 rounded-[32px] border border-slate-100 bg-white space-y-4 shadow-sm">
						<h3 className="flex items-center gap-3">
							<Bot className="text-purple-600" size={24} />
							Sales Assistance
						</h3>
						<p className="text-slate-600">Witzo can:</p>
						<ul className="space-y-3 list-none p-0 ml-4">
							{[
								"Explain services",
								"Compare offerings",
								"Guide users to relevant pages",
								"Encourage contact form submissions",
							].map((item, i) => (
								<li key={i} className="flex gap-2 text-slate-600">
									<CheckCircle2 size={16} className="text-purple-400 mt-1" />
									<span>{item}</span>
								</li>
							))}
						</ul>
						<p className="text-slate-600">It acts as a 24/7 pre-sales assistant embedded in your website.</p>
					</div>
				</div>
			</motion.section>

			{/* Architecture */}
			<motion.section {...fadeInUp} className="section-space pb-12 border-b border-slate-100">
				<h2>High-Level Architecture</h2>
				<p className="text-slate-600 mb-12">Witzo follows a structured pipeline:</p>

				<div className="space-y-12">
					{[
						{
							title: "1. Authentication Layer",
							desc: "Email OTP login or Google authentication. Secure session handling. CSRF protection and input validation.",
							icon: ShieldCheck,
							color: "text-blue-600",
							bg: "bg-blue-50",
						},
						{
							title: "2. Knowledge Processing Layer",
							desc: "Website scraping. Document parsing. Content chunking. Vector indexing for retrieval. This enables RAG-based answer generation.",
							icon: Globe,
							color: "text-emerald-600",
							bg: "bg-emerald-50",
						},
						{
							title: "3. Widget Layer",
							desc: "Customizable UI (colors, title, welcome message, logo URL). Embedded via script tag. Domain allowlist validation. Public chat webhook endpoint.",
							icon: Bot,
							color: "text-indigo-600",
							bg: "bg-indigo-50",
						},
						{
							title: "4. AI Response Layer",
							desc: "Usage check and limit enforcement. Context retrieval. AI response generation. Conversation tracking. Optional rating system.",
							icon: Sparkles,
							color: "text-purple-600",
							bg: "bg-purple-50",
						},
						{
							title: "5. Analytics and Lead Layer",
							desc: "Conversation tracking. Lead storage. Usage monitoring. Chat summaries. Rating collection (plan-based).",
							icon: BarChart3,
							color: "text-amber-600",
							bg: "bg-amber-50",
						},
					].map((layer, i) => (
						<div key={i} className="flex gap-8 items-start">
							<div className="relative shrink-0">
								<div
									className={`w-12 h-12 rounded-full ${layer.bg} ${layer.color} flex items-center justify-center z-10 relative border border-white`}
								>
									<layer.icon size={20} />
								</div>
								{i < 4 && <div className="absolute top-12 left-6 w-[2px] h-24 bg-slate-100" />}
							</div>
							<div>
								<h4 className="font-bold text-slate-900">{layer.title}</h4>
								<p className="text-slate-600">{layer.desc}</p>
							</div>
						</div>
					))}
				</div>

				<div className="mt-16 bg-slate-50 p-8 rounded-3xl border border-slate-100">
					<p className="font-semibold text-slate-800 mb-4">All activity is visible inside:</p>
					<div className="flex flex-wrap gap-3">
						{["Data Sources", "Conversations", "Leads", "Analytics", "Feedback"].map((item, i) => (
							<span key={i} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium">
								{item}
							</span>
						))}
					</div>
				</div>
			</motion.section>

			{/* Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="bg-orange-50/50 border border-orange-100 p-8 rounded-[40px]">
					<h2 className="flex items-center gap-3 mb-8 text-orange-900">
						<AlertCircle className="text-orange-600" size={28} />
						Important Notes or Limitations
					</h2>
					<ul className="grid md:grid-cols-2 gap-6 list-none p-0">
						{[
							"Free plan includes limited pages, documents, and lead storage.",
							"Fallback lead form is not available on the Free plan.",
							"CRM integration is available on Standard and Enterprise plans.",
							"White-label is Enterprise-only. Plan Restriction: Available on Enterprise only.",
							"Dedicated AI tone configuration is not currently available in the dashboard.",
							"A public system status page is not currently available.",
							"GDPR compliance requires operational and legal processes beyond application code.",
						].map((note, i) => (
							<li key={i} className="flex gap-4 text-orange-800">
								<ArrowRight size={16} className="mt-1 shrink-0 text-orange-400" />
								<p className="!mb-0 text-sm leading-relaxed">{note}</p>
							</li>
						))}
					</ul>
				</div>
			</motion.section>
		</div>
	);
};

export default OverviewPage;
