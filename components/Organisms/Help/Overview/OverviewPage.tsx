"use client";

import React from "react";
import {
	Bot,
	Globe,
	FileText,
	Zap,
	Users,
	Target,
	ShieldCheck,
	BarChart3,
	AlertCircle,
	MessageSquare,
	ArrowRight,
	CheckCircle2,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const OverviewPage = () => {
	return (
		<div id="overview" className="max-w-[1100px] mx-auto pb-32 text-left overflow-hidden text-slate-900">
			{/* Header */}
			<header className="border-b border-slate-200 md:pb-6 mb-8">
				<h1 className="text-3xl font-bold tracking-tight mb-4">What Is Witzo AI Agent?</h1>
				<section>
					<p className="text-lg text-slate-600 leading-relaxed font-normal">
						Witzo is an AI chat agent trained on your website and documents, designed to automate support and capture
						leads directly on your site.
					</p>
				</section>
			</header>

			{/* Overview Section */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-4 border-b border-slate-100 pb-2">Overview</h2>
				<div className="space-y-4 max-w-4xl">
					<p className="leading-relaxed text-slate-700">
						Witzo is an AI-powered chat assistant that learns from your business content. Instead of responding with
						prewritten scripts, it answers questions using your website pages and uploaded documents.
					</p>
					<p className="text-slate-700 font-medium">
						It is built for businesses that want intelligent, context-aware conversations without building a complex AI
						system from scratch.
					</p>
				</div>
			</section>

			{/* What Witzo Does */}
			<section id="capabilities" className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">What Witzo Does</h2>
				<p className="mb-6 text-slate-700">Witzo trains on your business content using two Data Sources:</p>

				<div className="border border-slate-200 mb-8 overflow-hidden rounded-md">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-1/3 text-slate-900 font-semibold px-6">Data Source</TableHead>
								<TableHead className="text-slate-900 font-semibold px-6">Details</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							<TableRow>
								<TableCell className="font-medium px-6 py-4">
									<div className="flex items-center gap-2">
										<Globe size={16} className="text-slate-600" />
										Website pages (via URL scraping)
									</div>
								</TableCell>
								<TableCell className="text-slate-600 px-6 py-4">URL scraping</TableCell>
							</TableRow>
							<TableRow>
								<TableCell className="font-medium px-6 py-4">
									<div className="flex items-center gap-2">
										<FileText size={16} className="text-slate-600" />
										Uploaded documents
									</div>
								</TableCell>
								<TableCell className="text-slate-600 px-6 py-4">PDF, DOC, DOCX, CSV, XLS, XLSX, TXT</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>

				<div className="space-y-8">
					<p className="text-slate-800 leading-relaxed font-semibold">
						After training, the AI retrieves relevant content and generates answers using a Retrieval-Augmented
						Generation (RAG) pipeline
					</p>

					<div className="space-y-6 mt-10">
						<h4 className="font-bold text-slate-900 text-sm uppercase">When a visitor asks a question:</h4>
						<ul className="space-y-4 mt-6">
							{[
								"The message is sent to Witzo’s chat pipeline.",
								"Relevant content is retrieved from indexed data.",
								"The AI generates a context-aware response.",
								"The conversation is tracked in your dashboard.",
							].map((step, i) => (
								<li key={i} className="flex gap-4">
									<div className="font-bold text-slate-500 min-w-[20px]">{i + 1}.</div>
									<p className="!mb-0 text-slate-700 leading-relaxed">{step}</p>
								</li>
							))}
						</ul>
					</div>
					<p className="italic text-slate-500 border-l-4 border-slate-600 bg-gray-50 pl-4 py-3">
						This means responses are based on your business data, not generic chatbot scripts.
					</p>
				</div>
			</section>

			{/* Comparison */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">
					How It Differs from Traditional Chatbots
				</h2>
				<div className="border border-slate-200 mb-8 overflow-hidden rounded-md">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-1/2 text-slate-900 font-semibold px-6">Traditional chatbots:</TableHead>
								<TableHead className="text-slate-900 font-semibold px-6">Witzo AI Agent</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							<TableRow className="hover:bg-white">
								<TableCell className="text-slate-600 align-top px-6 py-8">
									<ul className="space-y-3">
										<li className="flex gap-3">
											<div className="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
											<span className="text-sm">Use fixed decision trees</span>
										</li>
										<li className="flex gap-3">
											<div className="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
											<span className="text-sm">Depend on manually created Q&A pairs</span>
										</li>
										<li className="flex gap-3">
											<div className="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
											<span className="text-sm">Break when users ask unexpected questions</span>
										</li>
										<li className="flex gap-3">
											<div className="w-1 h-1 rounded-full bg-slate-400 mt-2 shrink-0" />
											<span className="text-sm">Require constant manual updating</span>
										</li>
									</ul>
								</TableCell>
								<TableCell className="align-top px-6 py-8 border-l border-slate-100">
									<div className="space-y-6">
										<p className="text-slate-900 font-bold">Witzo works differently.</p>
										<div className="space-y-5">
											<div className="space-y-1">
												<p className="font-bold text-slate-900 !mb-1">1. No Decision Trees</p>
												<p className="text-sm text-slate-600 leading-relaxed">
													Witzo does not rely on predefined flows. It retrieves content dynamically based on the
													visitor’s query.
												</p>
											</div>
											<div className="space-y-1">
												<p className="font-bold text-slate-900 !mb-1">2. Context-Aware Responses</p>
												<p className="text-sm text-slate-600 leading-relaxed">
													Instead of matching keywords, Witzo understands intent and retrieves the most relevant content
													chunk.
												</p>
											</div>
											<div className="space-y-1">
												<p className="font-bold text-slate-900 !mb-1">3. Continuous Learning Model</p>
												<p className="text-sm text-slate-600 leading-relaxed">
													When you update your website or upload new documents, you can retrain your Data Sources. The
													AI then uses the updated information.
												</p>
											</div>
											<div className="space-y-1">
												<p className="font-bold text-slate-900 !mb-1">4. Usage-Controlled AI</p>
												<p className="text-sm text-slate-600 leading-relaxed">
													Each interaction is tracked as a conversation. Limits are enforced based on your plan
													configuration
												</p>
											</div>
										</div>
										<p className="text-xs font-bold !text-blue-600 !mb-1 border-t border-slate-50 pt-0 uppercase tracking-wider">
											This ensures predictable usage and billing behavior.
										</p>
									</div>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>
			</section>

			{/* Who It Is For */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">Who It Is For</h2>
				<div className="space-y-8">
					<div className="space-y-4">
						<p className="font-bold text-slate-900 text-sm uppercase tracking-wider">Witzo is designed for:</p>
						<div className="grid grid-cols-2 md:grid-cols-3 gap-6">
							{[
								"SaaS companies",
								"Service-based businesses",
								"E-commerce brands",
								"Agencies",
								"Educational platforms",
								"Industrial and B2B companies",
							].map((item, i) => (
								<div key={i} className="flex gap-3 items-center text-slate-700">
									<CheckCircle2 size={14} className="text-slate-600" />
									<span className="text-sm font-medium">{item}</span>
								</div>
							))}
						</div>
					</div>
					<div className="space-y-4 pt-8 border-t border-slate-100">
						<p className="font-bold text-slate-900 text-sm uppercase tracking-wider">It is suitable for teams that:</p>
						<ul className="space-y-3">
							{[
								"Receive repetitive customer questions",
								"Want to automate first-level support",
								"Need better lead qualification",
								"Want an AI assistant trained on real business data",
							].map((item, i) => (
								<li key={i} className="flex gap-4 text-slate-700">
									<ArrowRight size={14} className="text-slate-500 mt-1 shrink-0" />
									<span className="text-sm">{item}</span>
								</li>
							))}
						</ul>
						<p className="pt-6 text-xs font-bold text-slate-400 italic">No technical AI knowledge is required.</p>
					</div>
				</div>
			</section>

			{/* Core Use Cases */}
			<section className="section-space" id="use-cases">
				<h2 className="text-xl font-bold text-black mb-10 border-b border-gray-100 pb-2">Core Use Cases</h2>
				<div className="space-y-16">
					{/* Lead Capture */}
					<div className="space-y-6">
						<h3 className="text-lg font-bold flex items-center gap-3 text-black">
							<Target size={20} className="text-black shrink-0" />
							Lead Capture
						</h3>
						<div className="space-y-6 pl-9">
							<p className="text-gray-700 font-medium">
								Witzo can collect visitor contact information during conversations.
							</p>

							<div className="space-y-4 pt-6 border-t border-gray-200/90 max-w-3xl">
								<p className="font-bold text-black">On Basic and Enterprise plans:</p>
								<ul className="space-y-1">
									{[
										"Fallback lead form activates when limits are reached.",
										"Leads are stored inside the Leads dashboard.",
										"Auto follow-up email can be triggered.",
									].map((item, i) => (
										<li
											key={i}
											className="flex gap-4 items-center p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
										>
											<CheckCircle2 size={16} className="text-black shrink-0" />
											{item}
										</li>
									))}
								</ul>
								<div className="mx-2 px-3 py-2 bg-amber-50 rounded-lg border border-amber-200 inline-flex items-center gap-2">
									<span className="text-[10px] font-bold text-amber-900 uppercase tracking-widest leading-none">
										Plan Restriction:
									</span>
									<span className="text-xs text-amber-900 font-medium leading-none">
										Available on Basic and Enterprise only.
									</span>
								</div>
								<p className="text-black font-bold text-sm italic">
									This turns conversations into actionable opportunities.
								</p>
							</div>
						</div>
					</div>

					{/* Support Automation */}
					<div className="space-y-6">
						<h3 className="text-lg font-bold flex items-center gap-3 text-black">
							<MessageSquare size={20} className="text-black shrink-0" />
							Support Automation
						</h3>
						<div className="space-y-6 pl-9">
							<p className="text-gray-700 font-medium">Witzo answers:</p>
							<div className="grid grid-cols-2 lg:grid-cols-5 gap-3 max-w-4xl">
								{[
									"Product questions",
									"Pricing questions",
									"Policy questions",
									"Technical FAQs",
									"Service details",
								].map((item, i) => (
									<div
										key={i}
										className="text-[11px] font-bold text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100 uppercase tracking-wider text-center flex items-center justify-center"
									>
										{item}
									</div>
								))}
							</div>
							<p className="text-gray-700 leading-relaxed pt-2 font-medium">This reduces manual support workload.</p>
							<p className="text-gray-500 italic text-sm border-l-4 border-gray-600 bg-gray-50 pl-4 py-3 font-medium">
								Instead of sending users to static FAQ pages, the AI provides direct answers.
							</p>
						</div>
					</div>

					{/* FAQ Automation */}
					<div className="space-y-6">
						<h3 className="text-lg font-bold flex items-center gap-3 text-black">
							<Bot size={20} className="text-black shrink-0" />
							FAQ Automation
						</h3>
						<div className="space-y-6 pl-9">
							<p className="text-gray-700 font-medium">Instead of building a large FAQ page manually:</p>
							<div className="space-y-1">
								{["Add your website to Data Sources.", "Upload your documentation.", "Retrain the AI."].map(
									(item, i) => (
										<div
											key={i}
											className="flex gap-4 items-center p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-black font-bold"
										>
											<div className="w-8 h-8 rounded-lg bg-black/50 flex items-center justify-center text-[12px] text-white font-bold shrink-0">
												{i + 1}
											</div>
											{item}
										</div>
									),
								)}
							</div>
							<p className="text-gray-700 leading-relaxed font-medium">
								Witzo automatically uses this information to respond to common queries.
							</p>
							<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
								<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
								<span className="text-sm text-blue-900 font-medium">No manual Q&A configuration is required.</span>
							</div>
						</div>
					</div>

					{/* Sales Assistance */}
					<div className="space-y-6">
						<h3 className="text-lg font-bold flex items-center gap-3 text-black">
							<Zap size={20} className="text-black shrink-0" />
							Sales Assistance
						</h3>
						<div className="space-y-6 pl-9">
							<p className="text-gray-700 font-medium">Witzo can:</p>
							<ul className="space-y-1">
								{[
									"Explain services",
									"Compare offerings",
									"Guide users to relevant pages",
									"Encourage contact form submissions",
								].map((item, i) => (
									<li
										key={i}
										className="flex gap-4 items-center p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
									>
										<CheckCircle2 size={16} className="text-black shrink-0" />
										<span className="text-sm leading-none">{item}</span>
									</li>
								))}
							</ul>
							<p className="text-black font-medium border-l-4 border-gray-600 bg-gray-50 pl-4 py-3 italic">
								It acts as a 24/7 pre-sales assistant embedded in your website.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* High-Level Architecture */}
			<section className="section-space" id="architecture">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">High-Level Architecture Overview</h2>
				<p className="text-slate-700 mb-8 font-bold">Witzo follows a structured pipeline:</p>

				<div className="border border-slate-200 overflow-hidden rounded-md">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-[80px] text-slate-900 font-semibold px-6">Layer</TableHead>
								<TableHead className="w-1/3 text-slate-900 font-semibold px-6">Component</TableHead>
								<TableHead className="text-slate-900 font-semibold px-6">Details</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{
									title: "Authentication Layer",
									details:
										"Email OTP login or Google authentication. Secure session handling. CSRF protection and input validation.",
								},
								{
									title: "Knowledge Processing Layer",
									details:
										"Website scraping. Document parsing. Content chunking. Vector indexing for retrieval. This enables RAG-based answer generation.",
								},
								{
									title: "Widget Layer",
									details:
										"Customizable UI (colors, title, welcome message, logo URL). Embedded via script tag. Domain allowlist validation. Public chat webhook endpoint.",
								},
								{
									title: "AI Response Layer",
									details:
										"Usage check and limit enforcement. Context retrieval. AI response generation. Conversation tracking. Optional rating system.",
								},
								{
									title: "Analytics and Lead Layer",
									details:
										"Conversation tracking. Lead storage. Usage monitoring. Chat summaries. Rating collection (plan-based).",
								},
							].map((layer, i) => (
								<TableRow key={i} className="border-b border-slate-100 last:border-0 ">
									<TableCell className="font-bold text-slate-400 px-6 py-6">{i + 1}</TableCell>
									<TableCell className="font-bold text-slate-900 px-6 py-6 whitespace-nowrap">{layer.title}</TableCell>
									<TableCell className="text-slate-600 leading-relaxed text-sm px-6 py-6">{layer.details}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>

				<div className="mt-12 pt-10 border-t border-slate-100">
					<p className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-8">
						All activity is visible inside:
					</p>
					<div className="grid grid-cols-2 md:grid-cols-5 gap-6">
						{["Data Sources", "Conversations", "Leads", "Analytics", "Feedback"].map((item, i) => (
							<div
								key={i}
								className="text-[11px] font-bold text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100 uppercase tracking-wider text-center flex items-center justify-center"
							>
								{item}
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Limitations */}
			<section className="section-space pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200" id="limitations">
				<h2 className="text-xl font-semibold mb-8 border-b border-slate-100 pb-2">Important Notes or Limitations</h2>
				<div className="space-y-8">
					<ul className="space-y-6">
						{[
							"Free plan includes limited pages, documents, and lead storage.",
							"Fallback lead form is not available on the Free plan.",
							"CRM integration is Enterprise-only.",
							"Plan Restriction: Available on Enterprise only.",
							"White-label is Enterprise-only.",
							"Plan Restriction: Available on Enterprise only.",
							"Dedicated AI tone configuration is not currently available in the dashboard.",
							"A public system status page is not currently available.",
							"GDPR compliance requires operational and legal processes beyond application code.",
						].map((note, i) => (
							<li key={i} className="flex gap-4">
								{note.includes("Plan Restriction") ? (
									<div className="flex flex-col gap-1 w-full pl-8">
										<span className="text-[12px] font-bold text-amber-600 border border-amber-400 px-3 py-1 rounded uppercase w-fit">
											{note}
										</span>
									</div>
								) : (
									<div className="flex gap-4">
										<ArrowRight size={16} className="text-gray-700 shrink-0" />
										<p className="!mb-0 leading-relaxed text-slate-700 font-medium text-sm">{note}</p>
									</div>
								)}
							</li>
						))}
					</ul>
				</div>
			</section>
		</div>
	);
};

export default OverviewPage;
