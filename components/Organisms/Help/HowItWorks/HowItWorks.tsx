"use client";

import React from "react";
import { motion } from "framer-motion";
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
	CheckCircle2,
	ArrowRight,
	ShieldCheck,
	Zap,
	FileText,
	Key,
	Search,
	BarChart3,
	RefreshCcw,
	Sparkles,
} from "lucide-react";

const fadeInUp = {
	initial: { opacity: 0, y: 20 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.5 },
};

const HowItWorks = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-100 pb-12 mb-12">
				<h1 className="section-title-h1">How Witzo Works (Pipeline Overview)</h1>
				<p className="text-xl text-gray-600 leading-relaxed font-normal mt-4">
					Understand what happens from signup to AI response, usage tracking, and lead capture.
				</p>
			</motion.div>

			{/* Overview Section */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-2xl font-bold text-gray-900 mb-6 font-primary">Overview</h2>
				<div className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100 mb-16">
					<p className="text-gray-700 leading-relaxed text-lg">
						Witzo follows a structured pipeline. From account creation to AI response generation, every step is tracked
						and validated. This ensures your widget answers accurately and respects plan limits.
					</p>
				</div>
			</motion.section>

			{/* Steps Section - Pipeline Style */}
			<div className="relative space-y-24 mb-32 pl-12">
				{/* Global Connecting Line */}
				<div className="absolute left-4 top-2 bottom-2 w-px bg-gray-200" />

				{[
					{
						title: "1. Account Creation",
						content: (
							<>
								<p className="text-gray-700 mb-6">You create your account using:</p>
								<ul className="space-y-4 list-none p-0">
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-blue-400 shrink-0 mt-1" />
										<span>Email OTP verification, or</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-blue-400 shrink-0 mt-1" />
										<span>Google login</span>
									</li>
								</ul>
								<p className="mt-6 text-gray-700">
									After login, you are redirected to your dashboard. First-time users see a guided setup flow.
								</p>
							</>
						),
						icon: <UserPlus size={20} />,
						color: "text-blue-500",
						bg: "bg-blue-50",
					},
					{
						title: "2. Widget Creation",
						content: (
							<>
								<p className="text-gray-700 mb-4">Inside the dashboard, a unique widget key is generated.</p>
								<p className="text-gray-700 mb-4 font-semibold text-sm uppercase tracking-wider">This widget key:</p>
								<ul className="space-y-4 list-none p-0">
									<li className="flex gap-3 text-gray-600">
										<ArrowRight size={18} className="text-indigo-400 shrink-0 mt-1" />
										<span>Connects your website to your Witzo account</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<ArrowRight size={18} className="text-indigo-400 shrink-0 mt-1" />
										<span>Validates usage and plan limits</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<ArrowRight size={18} className="text-indigo-400 shrink-0 mt-1" />
										<span>Routes conversations to your knowledge base</span>
									</li>
								</ul>
								<p className="mt-6 text-gray-600 italic border-l-2 border-indigo-100 pl-4">
									Without a valid widget key, the widget will not respond.
								</p>
							</>
						),
						icon: <Key size={20} />,
						color: "text-indigo-500",
						bg: "bg-indigo-50",
					},
					{
						title: "3. Website Scraping",
						content: (
							<>
								<p className="text-gray-700 mb-6">When you add a website in Dashboard → Data Sources, Witzo:</p>
								<ul className="space-y-4 list-none p-0">
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-1" />
										<span>Starts crawling from your submitted URL</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-1" />
										<span>Discovers internal links within allowed scope</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-1" />
										<span>Extracts readable text content</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-1" />
										<span>Filters unsupported or blocked pages</span>
									</li>
								</ul>
								<p className="mt-6 text-gray-900 font-semibold">Only accessible public pages are indexed.</p>
							</>
						),
						icon: <Search size={20} />,
						color: "text-emerald-500",
						bg: "bg-emerald-50",
					},
					{
						title: "4. Content Chunking and Indexing",
						content: (
							<>
								<p className="text-gray-700 mb-6">After scraping:</p>
								<ul className="space-y-2 list-disc pl-5 text-gray-600">
									<li>Content is broken into smaller “chunks”</li>
									<li>Each chunk is converted into vector embeddings</li>
									<li>Indexed for retrieval-based generation (RAG)</li>
								</ul>
								<p className="mt-6 text-gray-700">
									This allows the AI to retrieve relevant content before generating an answer.
								</p>
							</>
						),
						icon: <Database size={20} />,
						color: "text-purple-500",
						bg: "bg-purple-50",
					},
					{
						title: "5. AI Response Generation",
						content: (
							<>
								<p className="text-gray-700 mb-6">When a visitor asks a question:</p>
								<div className="grid md:grid-cols-2 gap-4">
									{[
										"The message hits the public chat endpoint",
										"Usage validation runs (conversation limit check)",
										"Relevant knowledge chunks are retrieved",
										"AI generates a contextual response",
										"The answer is returned to the widget",
									].map((txt, i) => (
										<div
											key={i}
											className="flex gap-3 p-3 bg-gray-50 rounded-xl text-sm text-gray-600 border border-gray-100"
										>
											<div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 border border-gray-200 text-[10px] font-bold">
												{i + 1}
											</div>
											{txt}
										</div>
									))}
								</div>
								<p className="mt-6 text-gray-900 font-semibold">Every response is grounded in your trained data.</p>
							</>
						),
						icon: <Zap size={20} />,
						color: "text-orange-500",
						bg: "bg-orange-50",
					},
					{
						title: "6. Usage Tracking",
						content: (
							<>
								<p className="text-gray-700 mb-4 text-lg">Each successful conversation:</p>
								<ul className="space-y-4 list-none p-0">
									<li className="flex gap-3 text-gray-600 bg-amber-50/30 p-4 rounded-xl border border-amber-100/50">
										<CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-1" />
										<span className="font-medium text-amber-900">Deducts from your monthly conversation limit</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<ArrowRight size={18} className="text-gray-400 shrink-0 mt-1" />
										<span>Updates usage records</span>
									</li>
									<li className="flex gap-3 text-gray-600">
										<ArrowRight size={18} className="text-gray-400 shrink-0 mt-1" />
										<span>Logs session context</span>
									</li>
								</ul>
								<p className="mt-6 text-gray-700">Usage resets monthly based on your subscription cycle.</p>
							</>
						),
						icon: <Activity size={20} />,
						color: "text-amber-500",
						bg: "bg-amber-50",
					},
					{
						title: "7. Lead Extraction",
						content: (
							<>
								<p className="text-gray-700 mb-6 font-medium">If a visitor shares contact details:</p>
								<div className="flex flex-wrap gap-4 mb-10">
									{["Lead record created", "Chat summary attached", "Stored in Dashboard"].map((tag, i) => (
										<div
											key={i}
											className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-bold rounded-lg border border-blue-100"
										>
											{tag}
										</div>
									))}
								</div>

								<div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
									<p className="text-gray-900 font-bold mb-4">If the fallback lead form is enabled:</p>
									<p className="text-xs font-bold text-amber-700 mb-6 bg-amber-100 p-2 rounded-lg inline-block uppercase tracking-wider">
										Plan Restriction: Available on Basic, Standard, and Enterprise plans
									</p>
									<p className="text-gray-700 mb-4">When your conversation limit is reached:</p>
									<div className="grid md:grid-cols-3 gap-4">
										{["Chat stops", "Visitor submits details", "Lead stored for follow-up"].map((s, i) => (
											<div key={i} className="p-4 bg-white rounded-2xl border border-gray-200 text-sm text-center">
												{s}
											</div>
										))}
									</div>
									<p className="mt-6 text-gray-500 text-[13px] italic">
										Free plan does not include fallback lead form.
									</p>
								</div>
							</>
						),
						icon: <Users size={20} />,
						color: "text-blue-500",
						bg: "bg-blue-50",
					},
					{
						title: "8. Analytics",
						content: (
							<>
								<p className="text-gray-700 mb-8">In Dashboard → Analytics, you can track:</p>
								<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
									{["Total conversations", "Usage trends", "Lead activity", "Rating metrics"].map((it, i) => (
										<div key={i} className="text-center group">
											<div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mx-auto mb-3 text-gray-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors">
												<BarChart3 size={20} />
											</div>
											<span className="text-sm font-medium text-gray-700">{it}</span>
										</div>
									))}
								</div>
								<div className="p-3 bg-amber-50 rounded-xl border border-amber-100 inline-block">
									<p className="text-xs font-bold text-amber-800 !mb-0">
										PLAN RESTRICTION: Chat rating is available on Basic, Standard, and Enterprise plans.
									</p>
								</div>
							</>
						),
						icon: <BarChart3 size={20} />,
						color: "text-indigo-500",
						bg: "bg-indigo-50",
					},
				].map((step, i) => (
					<motion.div key={i} {...fadeInUp} className="relative">
						{/* Step Marker */}
						<div
							className={`absolute -left-12 top-0 w-8 h-8 rounded-full ${step.bg} border-4 border-white shadow-sm flex items-center justify-center ${step.color} z-10`}
						>
							{step.icon}
						</div>

						<div className="pb-8">
							<h3 className="text-2xl font-bold text-gray-900 mb-8 font-primary">{step.title}</h3>
							<div className="max-w-4xl">{step.content}</div>
						</div>
					</motion.div>
				))}
			</div>

			{/* What Happens Deep Dive */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="bg-gray-50 p-12 rounded-[48px] border border-gray-100">
					<h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Visitor Query Lifecycle</h2>
					<div className="max-w-3xl mx-auto space-y-4">
						{[
							"Widget sends message to Witzo backend",
							"System verifies widget key",
							"Plan limit check runs",
							"Knowledge retrieval runs",
							"AI generates grounded answer",
							"Usage is recorded",
							"Response appears in widget",
						].map((step, i) => (
							<div key={i} className="flex gap-6 items-center border-b border-gray-200/50 pb-4 last:border-0 last:pb-0">
								<span className="text-lg font-bold text-gray-300 w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
								<p className="!mb-0 text-gray-700 text-lg">{step}</p>
							</div>
						))}
					</div>

					<div className="mt-16 bg-white p-8 rounded-3xl border border-gray-200">
						<h3 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
							<AlertTriangle size={20} />
							If limit is exceeded:
						</h3>
						<div className="grid md:grid-cols-2 gap-8">
							<div className="flex gap-4">
								<div className="w-2 h-2 rounded-full bg-red-400 mt-2 shrink-0" />
								<p className="text-gray-700 !mb-0">
									<strong className="text-gray-900">Chat is blocked:</strong> New requests will not be processed until
									the next cycle.
								</p>
							</div>
							<div className="flex gap-4">
								<div className="w-2 h-2 rounded-full bg-red-400 mt-2 shrink-0" />
								<p className="text-gray-700 !mb-0">
									<strong className="text-gray-900">Lead Form:</strong> Fallback lead form may appear if your plan
									supports it (Basic/Standard/Enterprise).
								</p>
							</div>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Limit Details */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="border-t border-gray-100 pt-16">
					<h2 className="text-2xl font-bold text-gray-900 mb-10">What Happens If the Conversation Limit Is Reached</h2>
					<div className="grid md:grid-cols-2 gap-12">
						<ul className="space-y-6 list-none p-0">
							{[
								"New chat requests are blocked",
								"A limit response is returned",
								"Reset date metadata is included",
								"Fallback lead form is triggered (if enabled)",
							].map((item, i) => (
								<li key={i} className="flex items-start gap-4">
									<div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2.5 shrink-0" />
									<p className="!mb-0 text-gray-700 text-lg">{item}</p>
								</li>
							))}
						</ul>
						<div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 self-start">
							<p className="text-sm font-bold text-amber-700 mb-4 uppercase tracking-widest">Plan Restriction</p>
							<p className="text-gray-800 font-medium mb-6">
								Fallback lead form is available on Basic, Standard, and Enterprise plans.
							</p>
							<div className="bg-amber-100/50 p-4 rounded-xl border border-amber-200 text-amber-900 font-bold text-center">
								Monthly limits reset automatically
							</div>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Retraining Section */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="flex items-center gap-4 mb-8">
					<div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
						<RefreshCcw size={20} />
					</div>
					<h2 className="text-2xl font-bold text-gray-900">How Retraining Works</h2>
				</div>
				<div className="max-w-4xl">
					<p className="text-gray-700 mb-12 text-lg">If your website changes, follow these steps in your dashboard:</p>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
						{[
							{ t: "Step 1", d: "Go to Dashboard → Data Sources" },
							{ t: "Step 2", d: "Update or remove URLs" },
							{ t: "Step 3", d: "Click retrain" },
						].map((s, i) => (
							<div key={i} className="border-l-2 border-blue-200 pl-6 py-2">
								<p className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">{s.t}</p>
								<p className="font-bold text-gray-900 text-lg">{s.d}</p>
							</div>
						))}
					</div>
					<div className="bg-slate-50 p-10 rounded-[32px] border border-slate-100">
						<h3 className="text-xl font-bold text-gray-900 mb-8 italic">The Retraining Process:</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
							{["Re-scrapes content", "Re-chunks updated data", "Rebuilds index", "Replaces outdated knowledge"].map(
								(item, i) => (
									<div key={i} className="flex gap-4 items-center">
										<CheckCircle2 size={18} className="text-gray-400" />
										<span className="text-gray-700">{item}</span>
									</div>
								),
							)}
						</div>
						<div className="p-4 bg-white rounded-xl border border-gray-200 inline-flex items-center gap-3">
							<Sparkles size={16} className="text-blue-400" />
							<p className="text-sm font-medium text-gray-600 !mb-0">
								For large changes, full retraining is recommended.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div>
					<div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] -mr-32 -mt-32" />
					<div className="flex items-center gap-3 mb-12 relative z-10">
						<h2 className="text-2xl font-bold mb-0 text-white">Important Notes</h2>
					</div>
					<ul className="grid md:grid-cols-2 gap-10 list-none p-0 relative z-10">
						{[
							"Private or password-protected pages are not scraped by default.",
							"Multilingual support depends on source content quality.",
							"Custom AI tone configuration is not currently available in the dashboard.",
							"CRM integration is available on Standard and Enterprise plans.",
						].map((note, i) => (
							<li key={i} className="flex gap-6 group">
								<ArrowRight
									size={20}
									className="mt-1 shrink-0 text-gray-700 group-hover:text-gray-500 transition-colors"
								/>
								<p className="!mb-0 text-gray-400 group-hover:text-gray-100 transition-colors text-lg leading-relaxed">
									{note}
								</p>
							</li>
						))}
					</ul>
				</div>
			</motion.section>
		</div>
	);
};

export default HowItWorks;
