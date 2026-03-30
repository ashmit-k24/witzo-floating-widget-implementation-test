"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
	ArrowRight,
	Bot,
	CheckCircle2,
	FileText,
	Globe,
	MessageSquare,
	Target,
	TriangleAlert,
	Zap,
	Search,
	Sparkles,
	LayoutDashboard,
	Send,
	Building2,
	Briefcase,
	ShoppingCart,
	GraduationCap,
	Users,
	Check,
	Database,
	Inbox,
	BarChart3,
	ThumbsUp,
	History,
	ChevronRight,
	Camera,
	ChartColumn,
	HeartHandshake,
} from "lucide-react";

const OverviewPage = () => {
	return (
		<div id="overview" className="max-w-[1100px] mx-auto pb-32 text-left overflow-hidden text-gray-900">
			{/* Header */}
			<header className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="text-3xl font-bold tracking-tight mb-4">What Is Witzo AI Agent?</h1>
				<section>
					<p className="text-lg text-gray-600 leading-relaxed font-normal">
						Witzo is an AI chat agent trained on your website and documents, designed to automate support and capture
						leads directly on your site.
					</p>
				</section>
			</header>

			{/* Overview Section */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-4 border-b border-gray-100 pb-2">Overview</h2>
				<div className="space-y-4 max-w-4xl">
					<p className="leading-relaxed text-gray-700">
						Witzo is an AI-powered chat assistant that learns from your business content. Instead of responding with
						prewritten scripts, it answers questions using your website pages and uploaded documents.
					</p>
					<p className="text-gray-700 font-medium">
						It is built for businesses that want intelligent, context-aware conversations without building a complex AI
						system from scratch.
					</p>
				</div>
			</section>

			{/* What Witzo Does */}
			<section id="capabilities" className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-gray-100 pb-2">What Witzo Does</h2>
				<p className="mb-6 text-gray-700">Witzo trains on your business content using two Data Sources:</p>

				<div className="border border-gray-200 mb-8 overflow-hidden rounded-md">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-1/3 text-gray-900 font-semibold px-6">Data Source</TableHead>
								<TableHead className="text-gray-900 font-semibold px-6">Details</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							<TableRow>
								<TableCell className="font-medium px-6 py-4">
									<div className="flex items-center gap-2">
										<Globe size={16} className="text-gray-600" />
										Website pages (via URL scraping)
									</div>
								</TableCell>
								<TableCell className="text-gray-600 px-6 py-4">URL scraping</TableCell>
							</TableRow>
							<TableRow>
								<TableCell className="font-medium px-6 py-4">
									<div className="flex items-center gap-2">
										<FileText size={16} className="text-gray-600" />
										Uploaded documents
									</div>
								</TableCell>
								<TableCell className="text-gray-600 px-6 py-4">PDF, DOC, DOCX, CSV, XLS, XLSX, TXT</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>

				<div className="space-y-8">
					<p className="text-gray-800 leading-relaxed">
						After training, the AI retrieves relevant content and generates answers using a Retrieval-Augmented
						Generation (RAG) pipeline
					</p>

					<div className="mt-15">
						<h4 className="font-bold text-gray-400 text-[10px] uppercase mb-12 text-center">
							Standard Response Sequence
						</h4>
						<div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative mt-6 px-1">
							{/* Connector line for desktop */}
							<div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gray-100 -trangray-y-1/2 z-0" />

							{[
								{
									icon: <Send size={18} />,
									title: "Message Sent",
									desc: "The visitor query enters the system.",
									color: "text-blue-600",
									bg: "bg-blue-50/50 border-blue-100!",
								},
								{
									icon: <Search size={18} />,
									title: "Smart Retrieval",
									desc: "Context is pulled from your data sources.",
									color: "text-amber-600",
									bg: "bg-amber-50/50 border-amber-100!",
								},
								{
									icon: <Sparkles size={18} />,
									title: "AI Response",
									desc: "Generates a natural, context-aware answer.",
									color: "text-purple-600",
									bg: "bg-purple-50/50 border-purple-100!",
								},
								{
									icon: <LayoutDashboard size={18} />,
									title: "Logged",
									desc: "Every interaction is tracked for your review.",
									color: "text-emerald-600",
									bg: "bg-emerald-50/50 border-emerald-100!",
								},
							].map((step, i) => (
								<div
									key={i}
									className="relative z-10 bg-white shadow p-5 rounded-xl hover:border-gray-200 transition-all duration-300 group"
								>
									<div
										className={`w-10 h-10 border ${step.bg} ${step.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
									>
										{step.icon}
									</div>
									<h5 className="font-semibold! text-gray-800 mb-1 text-[16px]!">{step.title}</h5>
									<p className="text-sm! text-gray-600! leading-relaxed! mb-0">{step.desc}</p>
								</div>
							))}
						</div>
					</div>
					<p className="italic text-blue-900! border-l-4 border-blue-600 bg-blue-50 pl-4 py-3">
						This means responses are based on your business data, not generic chat agent scripts.
					</p>
				</div>
			</section>

			{/* Comparison */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-gray-100 pb-2">
					How It Differs from Traditional Chatbots
				</h2>
				<div className="border border-gray-200 mb-6 overflow-hidden rounded-md text-sm">
					<div className="overflow-x-auto">
						<Table className="table-auto w-full min-w-[600px]">
							{/* HEADER */}
							<TableHeader className="bg-gray-50">
								<TableRow>
									<TableHead className="w-1/2 px-4 py-3 text-gray-800 font-semibold">Traditional chatbots</TableHead>
									<TableHead className="px-4 py-3 text-gray-900 font-semibold">Witzo AI Agent</TableHead>
								</TableRow>
							</TableHeader>

							{/* BODY */}
							<TableBody>
								<TableRow className="hover:bg-gray-50/40">
									<TableCell className="px-4 py-3 text-gray-600 align-top whitespace-normal wrap-break-word">
										Use fixed decision trees
									</TableCell>
									<TableCell className="px-4 py-3 text-gray-700 align-top whitespace-normal wrap-break-word">
										<span className="font-semibold text-gray-900">No Decision Trees</span>
										<span className="text-gray-500">
											{" "}
											— Witzo does not rely on predefined flows. It retrieves content dynamically based on the visitor’s
											query.
										</span>
									</TableCell>
								</TableRow>

								<TableRow className="hover:bg-gray-50/40">
									<TableCell className="px-4 py-3 text-gray-600 align-top whitespace-normal break-words">
										Depend on manually created Q&amp;A pairs
									</TableCell>
									<TableCell className="px-4 py-3 text-gray-700 align-top whitespace-normal break-words">
										<span className="font-semibold text-gray-900">Context-Aware Responses</span>
										<span className="text-gray-500">
											{" "}
											— Instead of matching keywords, Witzo understands intent and retrieves the most relevant content
											chunk.
										</span>
									</TableCell>
								</TableRow>

								<TableRow className="hover:bg-gray-50/40">
									<TableCell className="px-4 py-3 text-gray-600 align-top whitespace-normal break-words">
										Break when users ask unexpected questions
									</TableCell>
									<TableCell className="px-4 py-3 text-gray-700 align-top whitespace-normal break-words">
										<span className="font-semibold text-gray-900">Continuous Learning Model</span>
										<span className="text-gray-500">
											{" "}
											— When you update your website or upload new documents, you can retrain your Data Sources. The AI
											then uses the updated information.
										</span>
									</TableCell>
								</TableRow>

								<TableRow className="hover:bg-gray-50/40">
									<TableCell className="px-4 py-3 text-gray-600 align-top whitespace-normal break-words">
										Require constant manual updating
									</TableCell>
									<TableCell className="px-4 py-3 text-gray-700 align-top whitespace-normal break-words">
										<span className="font-semibold text-gray-900">Usage-Controlled AI</span>
										<span className="text-gray-500">
											{" "}
											— Each interaction is tracked as a conversation. Limits are enforced based on your plan
											configuration.
										</span>
									</TableCell>
								</TableRow>

								{/* FOOT NOTE */}
								<TableRow className="bg-amber-50/60 border-t border-amber-100">
									<TableCell className="px-4 py-2 text-[12px] text-amber-700">
										<div className="flex items-center gap-2">
											<TriangleAlert size={14} />
											<span className="font-medium">Predictable usage and billing behavior</span>
										</div>
									</TableCell>
									<TableCell />
								</TableRow>
							</TableBody>
						</Table>
					</div>
				</div>
			</section>

			<section className="section-space">
				<h2 className="text-xl font-semibold mb-12 border-b border-gray-100 pb-2">Who It Is For</h2>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{/* Left Column: Industries */}
					<div className="bg-blue-50/50 border border-blue-200 rounded-2xl p-8">
						<p className="font-bold text-gray-400 text-[10px] uppercase tracking-widest mb-8">Target Industries</p>
						<div className="grid grid-cols-2 gap-3">
							{[
								{ label: "SaaS Companies", icon: <Bot size={16} />, color: "text-blue-500", bg: "bg-blue-50" },
								{
									label: "Service Business",
									icon: <Briefcase size={16} />,
									color: "text-amber-500",
									bg: "bg-amber-50",
								},
								{ label: "E-commerce", icon: <ShoppingCart size={16} />, color: "text-purple-500", bg: "bg-purple-50" },
								{ label: "Agencies", icon: <Building2 size={16} />, color: "text-emerald-500", bg: "bg-emerald-50" },
								{ label: "Education", icon: <GraduationCap size={16} />, color: "text-indigo-500", bg: "bg-indigo-50" },
								{ label: "B2B / Industrial", icon: <Target size={16} />, color: "text-rose-500", bg: "bg-rose-50" },
							].map((item, i) => (
								<div
									key={i}
									className="flex items-center gap-3 p-3 bg-white shadow-black/5 rounded-lg shadow hover:shadow-md transition-colors group"
								>
									<div
										className={`w-8 h-8 rounded-md ${item.bg} ${item.color} flex items-center justify-center transition-transform group-hover:scale-110`}
									>
										{item.icon}
									</div>
									<span className="text-xs font-semibold text-gray-600">{item.label}</span>
								</div>
							))}
						</div>
					</div>

					{/* Right Column: Teams */}
					<div className="bg-whitep-8 relative overflow-hidden group">
						<p className="font-bold text-gray-400 text-[10px] uppercase tracking-widest mb-8">
							Suitable for teams that:
						</p>
						<ul className="space-y-4 relative z-10">
							{[
								"Receive repetitive customer questions",
								"Want to automate first-level support",
								"Need better lead qualification",
								"Want an AI assistant trained on real business data",
							].map((item, i) => (
								<li key={i} className="flex gap-4 items-center">
									<div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
										<Check size={10} className="text-emerald-600" />
									</div>
									<span className="text-sm text-gray-600 font-medium leading-relaxed">{item}</span>
								</li>
							))}
						</ul>
						<div className="mt-8 pt-6 border-t border-gray-50 relative z-10 font-medium">
							<p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Requirements</p>
							<p className="text-xs text-gray-400! mt-2 italic">
								Minimal technical setup. Deploy instantly via script.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Core Use Cases */}
			<section className="section-space" id="use-cases">
				<h2 className="text-xl font-bold text-black mb-12 border-b border-gray-100 pb-2">Core Use Cases</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-1">
					{/* Lead Capture */}
					<div className="bg-white rounded-xl p-8  transition-all duration-300 group shadow hover:shadow-md">
						<div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white duration-300 transition-colors">
							<ChartColumn size={20} />
						</div>
						<h3 className="text-base font-bold text-gray-900 mb-3">Lead Capture</h3>
						<p className="text-gray-500 text-xs leading-relaxed mb-8">
							Witzo can collect visitor contact information during conversations.
						</p>

						<div className="space-y-3 mb-8">
							{[
								"Plan Restriction: Available on Basic, Standard and Enterprise only.",
								"Fallback lead form activates when limits are reached.",
								"Leads are stored inside the Leads dashboard.",
								"Auto follow-up email can be triggered.",
							].map((item, i) => (
								<div key={i} className="flex items-center gap-3">
									<CheckCircle2 size={16} className="text-blue-400" />
									<span className="text-sm text-gray-600 font-medium">{item}</span>
								</div>
							))}
						</div>

						<div className="p-3! bg-amber-50/50 rounded-lg border border-amber-100 mb-1!">
							<p className="text-[14px]! text-amber-800! font-medium! mb-0!">
								This turns conversations into actionable opportunities.
							</p>
						</div>
					</div>

					{/* Support Automation */}
					<div className="bg-white rounded-xl p-8  transition-all duration-300 group shadow hover:shadow-md">
						<div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors  duration-300">
							<HeartHandshake size={20} />
						</div>
						<h3 className="text-base font-bold text-gray-900 mb-3">Support Automation</h3>
						<p className="text-gray-500 text-xs leading-relaxed mb-2">Witzo answers:</p>

						<div className="flex flex-wrap gap-2 mb-6">
							{["Product questions", "Pricing questions", "Policy questions", "Technical FAQs", "Service details"].map(
								(tag, i) => (
									<span
										key={i}
										className="px-2 py-1 bg-emerald-50/50 text-emerald-600 rounded text-[9px] font-bold uppercase tracking-wider group-hover:bg-emerald-100 transition-colors  duration-300 "
									>
										{tag}
									</span>
								),
							)}
						</div>

						<p className="text-[11px] text-emerald-600! italic mb-1">This reduces manual support workload.</p>
						<p className="text-[11px] mb-0">
							Instead of sending users to static FAQ pages, the AI provides direct answers.
						</p>
					</div>

					{/* FAQ Automation */}
					<div className="bg-white rounded-xl p-8  transition-all duration-300 group shadow hover:shadow-md">
						<div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mb-6 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors  duration-300">
							<Bot size={20} />
						</div>
						<h3 className="text-base font-bold text-gray-900 mb-3">FAQ Automation</h3>
						<p className="text-gray-500 text-xs leading-relaxed mb-8">Instead of building a large FAQ page manually:</p>

						<div className="space-y-2">
							{["Add your website to Data Sources.", "Upload your documentation.", "Retrain the AI."].map((step, i) => (
								<div
									key={i}
									className="flex items-center gap-3 bg-purple-50/50 p-3 rounded-lg border border-purple-50 group-hover:border-purple-100 transition-colors  duration-300"
								>
									<span className="text-[12px] font-bold text-purple-900">{i + 1}.</span>
									<span className="text-sm text-purple-900! font-medium">{step}</span>
								</div>
							))}
						</div>
						<p className="text-[11px] text-purple-700 mt-4 mb-0! italic">
							Witzo automatically uses this information to respond to common queries. No manual Q&A configuration is
							required.
						</p>
					</div>

					{/* Sales Assistance */}
					<div className="bg-white rounded-xl p-8  transition-all duration-300 group shadow hover:shadow-md">
						<div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-6 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors  duration-300">
							<Zap size={20} />
						</div>
						<h3 className="text-base font-bold text-gray-900 mb-3">Sales Assistance</h3>
						<p className="text-gray-500 text-xs leading-relaxed mb-8">Witzo can:</p>

						<ul className="space-y-4">
							{[
								"Explain services",
								"Compare offerings",
								"Guide users to relevant pages",
								"Encourage contact form submissions",
							].map((item, i) => (
								<li key={i} className="flex items-center gap-3">
									<ArrowRight size={16} className="text-amber-600 shrink-0" />
									<span className="text-sm font-medium text-gray-800">{item}</span>
								</li>
							))}
						</ul>
						<p className="text-[11px] text-amber-700 mt-4 mb-0! italic">
							It acts as a 24/7 pre-sales assistant embedded in your website.
						</p>
					</div>
				</div>
			</section>

			{/* High-Level Architecture */}
			<section className="section-space" id="architecture">
				<h2 className="text-xl font-semibold mb-6 border-b border-gray-100 pb-2">High-Level Architecture Overview</h2>
				<p className="text-gray-700 mb-8">Witzo follows a structured pipeline:</p>

				<div className="border border-gray-200 overflow-hidden rounded-md text-sm">
					<div className="overflow-x-auto">
						<Table className="w-full min-w-[700px]">
							<TableHeader className="bg-gray-50">
								<TableRow>
									<TableHead className="w-[60px] px-4 py-3 text-gray-500 font-medium">#</TableHead>
									<TableHead className="w-[28%] px-4 py-3 text-gray-800 font-semibold">Component</TableHead>
									<TableHead className="w-[72%] px-4 py-3 text-gray-800 font-semibold">Details</TableHead>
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
									<TableRow key={i} className="hover:bg-gray-50/40">
										<TableCell className="px-4 py-3 align-top text-gray-400">{i + 1}</TableCell>

										<TableCell className="px-4 py-3 align-top font-semibold text-gray-900 whitespace-normal break-all">
											{layer.title}
										</TableCell>

										<TableCell className="px-4 py-3 align-top text-gray-600 leading-relaxed whitespace-normal break-all w-full">
											{layer.details}
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</div>

				<div className="mt-16 pt-12 border-t border-gray-100">
					<p className="font-bold text-gray-300 text-[10px] uppercase mb-12 text-center">
						Unified Platform Command Center
					</p>

					<div className="grid grid-cols-2 md:grid-cols-5 gap-4">
						{[
							{
								label: "Data Sources",
								icon: <Database size={20} />,
								color: "text-blue-500",
								bg: "bg-blue-50 border-blue-100",
							},
							{
								label: "Conversations",
								icon: <History size={20} />,
								color: "text-amber-500",
								bg: "bg-amber-50 border-amber-100",
							},
							{ label: "Leads", icon: <Inbox size={20} />, color: "text-rose-500", bg: "bg-rose-50 border-rose-100" },
							{
								label: "Analytics",
								icon: <BarChart3 size={20} />,
								color: "text-emerald-500",
								bg: "bg-emerald-50 border-emerald-100",
							},
							{
								label: "Feedback",
								icon: <ThumbsUp size={20} />,
								color: "text-indigo-500",
								bg: "bg-indigo-50 border-indigo-100",
							},
						].map((item, i) => (
							<div
								key={i}
								className="group flex flex-col items-center justify-center p-6 bg-gray-50/50 border border-gray-200 rounded-xl transition-all duration-300"
							>
								<div
									className={`w-10 h-10 border ${item.bg} ${item.color} rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
								>
									{item.icon}
								</div>
								<span className="text-[10px] font-bold text-gray-500 group-hover:text-gray-600 tracking-tight transition-colors uppercase">
									{item.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Limitations */}
			<section className="section-space pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200" id="limitations">
				<h2 className="text-xl font-semibold mb-8 border-b border-gray-100 pb-2">Important Notes or Limitations</h2>
				<div className="space-y-8">
					<ul className="space-y-6">
						{[
							"Free plan includes limited pages, documents, and lead storage.",
							"Fallback lead form is not available on the Free plan.",
							"CRM integration is Enterprise-only.",
							"Plan Restriction: Available on Standard and Enterprise only.",
							"White-label is Enterprise-only.",
							"Plan Restriction: Available on Standard and Enterprise only.",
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
										<p className="mb-0! leading-relaxed text-gray-700 font-medium text-sm">{note}</p>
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
