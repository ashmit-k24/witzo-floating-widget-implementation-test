"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
	CheckCircle2,
	HelpCircle,
	LayoutDashboard,
	Wand2,
	Settings2,
	Code2,
	BarChart3,
	AlertTriangle,
	ArrowRight,
	ChevronRight,
	Globe,
	Database,
	Palette,
	Zap,
	Cpu,
	RefreshCw,
	Search,
	Check,
	ClipboardCheck,
	Lock,
	MessageSquare,
	Users,
	TrendingUp,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { cn } from "@/lib/utils";

const fadeInUp = {
	initial: { opacity: 0, y: 30 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, margin: "-100px" },
	transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
} as const;

const staggerContainer = {
	initial: {},
	whileInView: { transition: { staggerChildren: 0.1 } },
};

const BrowserFrame = ({
	children,
	title,
	className,
}: {
	children: React.ReactNode;
	title?: string;
	className?: string;
}) => (
	<div
		className={cn(
			"w-full rounded-2xl overflow-hidden border border-gray-200/60 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] bg-white group hover:border-violet-300/50 transition-all duration-700",
			className,
		)}
	>
		<div className="bg-gray-50/80 backdrop-blur-md border-b border-gray-100 px-5 py-3.5 flex items-center justify-between">
			<div className="flex gap-2">
				<div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
				<div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
				<div className="w-3 h-3 rounded-full bg-[#27C93F]" />
			</div>
			{title && (
				<div className="text-[10px] md:text-[11px] text-[#0f172a] tracking-wider uppercase bg-white px-5 py-1.5 rounded-full border border-gray-200/50 shadow-sm">
					{title}
				</div>
			)}
			<div className="w-12 h-1" />
		</div>
		<div className="relative bg-white min-h-[350px] p-6 flex flex-col overflow-hidden">{children}</div>
	</div>
);

const DashboardMock = () => (
	<BrowserFrame title="WITZO Dashboard - Create Agent">
		<div className="flex flex-col gap-6 h-full">
			<div className="flex justify-between items-center">
				<div className="space-y-1">
					<div className="h-4 w-32 bg-gray-100 rounded-md" />
					<div className="h-3 w-48 bg-gray-50 rounded-md" />
				</div>
				<div className="flex gap-2">
					<div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
						<RefreshCw className="w-4 h-4 text-violet-600" />
					</div>
					<div className="h-8 w-24 rounded-lg bg-gray-100" />
				</div>
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div className="p-5 rounded-2xl border border-violet-100 bg-violet-50/40 relative overflow-hidden">
					<div className="mb-2 flex items-center justify-between">
						<span className="text-[10px] uppercase font-bold text-violet-500 tracking-wider">Agent Status</span>
						<div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
					</div>
					<div className="text-xl font-bold text-gray-800 ">Active Training</div>
					<div className="mt-4 flex flex-col gap-2">
						<div className="h-1.5 w-full bg-violet-100 rounded-full overflow-hidden">
							<motion.div
								initial={{ width: 0 }}
								whileInView={{ width: "65%" }}
								transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
								className="h-full bg-violet-600"
							/>
						</div>
						<div className="flex justify-between text-[10px] font-bold text-violet-400">
							<span>Training Progress</span>
							<span>65%</span>
						</div>
					</div>
				</div>
				<div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50/40">
					<div className="mb-2 flex items-center justify-between">
						<span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">Pages Picked</span>
						<Database className="w-3 h-3 text-emerald-400" />
					</div>
					<div className="text-xl font-bold text-gray-800 ">42 URLs</div>
					<div className="mt-3 text-[11px] text-emerald-600 font-medium">Scraping completed successfully</div>
				</div>
			</div>

			<div className="flex-1 flex flex-col justify-center items-center py-6">
				<div className="w-full max-w-xs space-y-4 mb-4">
					<div className="h-10 w-full bg-white border border-gray-200 rounded-xl px-4 flex items-center gap-3">
						<Globe className="w-4 h-4 text-gray-400" />
						<span className="text-xs text-gray-400">https://yourwebsite.com</span>
					</div>
				</div>
				<motion.button
					whileHover={{ scale: 1.02 }}
					className="group px-8 py-4 bg-violet-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-violet-200 flex items-center gap-3 transition-all hover:bg-violet-700"
				>
					<Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
					Create Agent
				</motion.button>
				<p className="mt-4 text-xs text-gray-400 font-medium italic">Enter your website URL to begin</p>
			</div>
		</div>
	</BrowserFrame>
);

const ScrapingResultsMock = () => (
	<BrowserFrame title="Website Scraping Results">
		<div className="flex flex-col gap-4 h-full">
			<div className="flex items-center justify-between mb-2">
				<div className="flex items-start gap-2">
					<div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
						<Search className="w-4 h-4 text-emerald-600" />
					</div>
					<div className="">
						<h4 className="text-xs font-bold text-gray-800 !mb-0">42 Pages Discovered</h4>
						<p className="text-[10px] text-[#0f172a] !mb-0">Review and select pages for training</p>
					</div>
				</div>
			</div>

			<div className="flex-1 space-y-2 overflow-hidden">
				{[
					{
						url: "/about",
						title: "About Us - Our Mission",
						content: "We are a leading provider of digital solutions...",
					},
					{
						url: "/pricing",
						title: "Pricing Plans & Packages",
						content: "Choose the perfect plan for your business needs.",
					},
					{
						url: "/faq",
						title: "Frequently Asked Questions",
						content: "Find answers to commonly asked questions about our services.",
					},
				].map((page, i) => (
					<motion.div
						key={i}
						initial={{ opacity: 0, x: -10 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ delay: i * 0.1 }}
						className="p-3 rounded-xl border border-gray-50 bg-gray-50/30 flex items-start gap-3 group hover:border-emerald-100 hover:bg-emerald-50/20 transition-all"
					>
						<div className="w-4 h-4 mt-0.5 rounded-sm border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center">
							<Check className="w-3 h-3 text-white" />
						</div>
						<div className="flex-1 space-y-1">
							<div className="flex items-center justify-between">
								<span className="text-[12px] font-bold text-emerald-600 bg-white px-2 py-0.5 rounded border border-emerald-50">
									{page.url}
								</span>
								<span className="text-[10px] text-[#0f172a]">Scraped successfully</span>
							</div>
							<div className="text-[11px] font-bold text-[#0f172a]">{page.title}</div>
							<div className="text-[10px] text-[#0f172a] line-clamp-1">{page.content}</div>
						</div>
					</motion.div>
				))}
			</div>

			<div className="pt-4 border-t border-gray-50 mt-auto">
				<Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm py-5 shadow-lg shadow-emerald-100">
					Confirm for Training
				</Button>
			</div>
		</div>
	</BrowserFrame>
);

const CustomizerMock = () => (
	<BrowserFrame title="Widget Customization">
		<div className="flex gap-6 h-full flex-1">
			<div className="w-1/2 space-y-6">
				<div className="space-y-4">
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Widget Color</div>
						<div className="flex gap-2">
							{["#7C3AED", "#EC4899", "#3B82F6", "#10B981"].map((c, i) => (
								<div
									key={i}
									className="w-8 h-8 rounded-lg cursor-pointer border-2 shadow-sm transition-transform hover:scale-110"
									style={{ backgroundColor: c, borderColor: i === 0 ? "white" : "transparent" }}
								/>
							))}
							<div className="w-8 h-8 rounded-lg bg-gray-50 border border-dashed border-gray-300 flex items-center justify-center text-gray-300 text-xs">
								+
							</div>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Chatbot Name</div>
						<div className="h-10 w-full bg-gray-50 rounded-xl border border-gray-100 px-4 flex items-center">
							<span className="text-xs text-gray-700 font-bold">Witzo Assistant</span>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Welcome Message</div>
						<div className="h-16 w-full bg-gray-50 rounded-xl border border-gray-100 p-3">
							<span className="text-xs text-gray-500 leading-relaxed">
								Hi there! How can I help you learn about Witzo today?
							</span>
						</div>
					</div>
					<div className="space-y-2">
						<div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Logo / Image</div>
						<div className="flex items-center gap-3">
							<div className="w-10 h-10 rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center">
								<Users className="w-5 h-5 text-violet-600" />
							</div>
							<Button variant="outline" className="h-10 text-[10px] font-bold rounded-lg border-gray-100">
								Upload Logo
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div className="w-1/2 border-l border-gray-50 pl-6 flex flex-col relative bg-gray-50/30 rounded-tr-xl">
				<div className="mb-4 text-[10px] font-bold text-gray-400 tracking-widest uppercase">Live Preview</div>
				<div className="flex-1 flex items-end justify-center pb-4">
					<div className="w-56 bg-white rounded-2xl shadow-2xl border border-violet-50 overflow-hidden">
						<div className="bg-violet-600 p-3 flex items-center gap-3">
							<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[10px] font-black text-violet-600">
								W
							</div>
							<div className="flex-1">
								<div className="text-[10px] font-bold text-white">Witzo Assistant</div>
								<div className="flex items-center gap-1">
									<div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
									<span className="text-[8px] text-violet-100">Online</span>
								</div>
							</div>
						</div>
						<div className="p-4 space-y-3">
							<div className="flex gap-2">
								<div className="w-6 h-6 rounded-full bg-gray-100 shrink-0" />
								<div className="bg-gray-100 p-2 rounded-2xl rounded-tl-none text-[9px] text-gray-600 leading-relaxed font-medium">
									Hello! How can I help you today?
								</div>
							</div>
							<div className="flex gap-2 justify-end">
								<div className="bg-violet-50 p-2 rounded-2xl rounded-br-none text-[9px] text-violet-700 leading-relaxed font-bold">
									Pricing plans?
								</div>
							</div>
							<div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
								<div className="flex-1 h-7 bg-gray-50 rounded-full border border-gray-100 px-3 flex items-center">
									<span className="text-[8px] text-gray-300">Type a message...</span>
								</div>
								<div className="w-7 h-7 bg-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-100">
									<ChevronRight className="w-3 h-3 text-white" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</BrowserFrame>
);

const EmbedCodeMock = () => (
	<BrowserFrame title="Integration - Embed Code">
		<div className="flex flex-col gap-6 p-2">
			<div className="space-y-2">
				<h4 className="text-sm font-bold text-gray-800 flex items-center gap-2">
					<Code2 className="w-4 h-4 text-violet-600" />
					JavaScript Snippet
				</h4>
				<p className="text-xs text-gray-500">
					Copy this code and paste it before the{" "}
					<code className="text-[10px] bg-gray-100 px-1 py-0.5 rounded text-violet-600">{`</body>`}</code> tag.
				</p>
			</div>
			<div className="relative group">
				<pre className="bg-slate-900 rounded-2xl p-6 text-[11px] font-mono text-indigo-200 overflow-x-auto border border-slate-800/50 shadow-inner">
					<code className="block leading-relaxed">
						{`<script type="text/javascript">\n`}
						{`  window.WITZO_ID = 'wtz-8829-ax91';\n`}
						{`  (function(){\n`}
						{`    var s=document.createElement('script');\n`}
						{`    s.src='https://cdn.witzo.ai/widget.js';\n`}
						{`    s.async=true;\n`}
						{`    document.body.appendChild(s);\n`}
						{`  })();\n`}
						{`</script>`}
					</code>
				</pre>
				<div className="absolute top-4 right-4 group-hover:opacity-100 transition-opacity">
					<Button
						variant="outline"
						className="h-8 bg-slate-800 border-slate-700 text-white text-xs gap-1.5 hover:bg-slate-700 hover:text-white rounded-lg"
					>
						<ClipboardCheck className="w-3.5 h-3.5" /> Copy Code
					</Button>
				</div>
			</div>
			<div className="grid grid-cols-3 gap-3">
				{["WordPress", "Shopify", "React"].map((platform) => (
					<div
						key={platform}
						className="p-3 rounded-xl border border-gray-100 bg-gray-100 flex flex-col items-center gap-2"
					>
						<div className="w-6 h-6 rounded-full bg-white shadow-sm border border-gray-100" />
						<span className="text-[12px] text-[#0f172a]">{platform} Guide</span>
					</div>
				))}
			</div>
		</div>
	</BrowserFrame>
);

const AnalyticsMock = () => (
	<BrowserFrame title="Analytics Dashboard">
		<div className="flex flex-col gap-6 flex-1">
			<div className="grid grid-cols-4 gap-3">
				{[
					{ label: "Total Chats", val: "1,248", change: "+12%" },
					{ label: "Avg Response", val: "0.2s", change: "Stable" },
					{ label: "Escalated", val: "14", change: "-5%" },
					{ label: "Knowledge Gaps", val: "3", change: "Attention" },
				].map((stat, i) => (
					<div key={i} className="p-3 rounded-xl border border-gray-100 bg-white shadow-sm flex flex-col gap-1">
						<span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider ">{stat.label}</span>
						<div className="text-sm font-black text-gray-800 ">{stat.val}</div>
						<div
							className={`text-[8px] font-bold ${stat.change.includes("+") ? "text-emerald-500" : stat.change.includes("-") ? "text-blue-500" : "text-amber-500"}`}
						>
							{stat.change}
						</div>
					</div>
				))}
			</div>

			<div className="flex-1 grid grid-cols-12 gap-4">
				<div className="col-span-8 p-4 rounded-xl border border-gray-100 bg-gray-50/30 flex flex-col gap-3">
					<div className="flex items-center justify-between">
						<span className="text-[11px] font-bold text-gray-700">Engagement Volume</span>
						<TrendingUp className="w-3 h-3 text-violet-400" />
					</div>
					<div className="flex-1 flex items-end gap-1.5 pb-2">
						{[30, 45, 35, 60, 55, 80, 65, 90, 75, 85, 95, 100].map((h, i) => (
							<motion.div
								key={i}
								initial={{ height: 0 }}
								whileInView={{ height: `${h}%` }}
								transition={{ duration: 1, delay: i * 0.05 }}
								className="flex-1 bg-violet-200 rounded-t-sm relative group"
							>
								<div className="absolute inset-0 bg-violet-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
							</motion.div>
						))}
					</div>
				</div>
				<div className="col-span-4 flex flex-col gap-3">
					<div className="p-4 rounded-xl border border-gray-100 bg-white shadow-sm flex-1 flex flex-col gap-2">
						<span className="text-[11px] font-bold text-gray-700">Top Questions</span>
						<div className="space-y-2">
							{["Pricing plans?", "API key?", "Setup guide"].map((q, i) => (
								<div key={i} className="flex flex-col gap-1">
									<div className="flex justify-between text-[10px] items-center">
										<span className="font-bold text-gray-500 truncate w-2/3">{q}</span>
										<span className="text-gray-300">82%</span>
									</div>
									<div className="h-1 w-full bg-gray-50 rounded-full overflow-hidden">
										<div
											className="h-full bg-violet-400 rounded-full"
											style={{ width: i === 0 ? "82%" : i === 1 ? "45%" : "25%" }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	</BrowserFrame>
);

// --- Main Page Component ---

export default function HelpOverviewPage() {
	return (
		<div className="max-w-[1100px] mx-auto pb-32">
			{/* Hero Header */}
			<motion.div
				{...fadeInUp}
				className="mb-20 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12"
			>
				<div className="flex-1 space-y-6">
					<h1 className="section-title-h1 text-[#0f172a]">
						Getting Started for WITZO: From Website URL to Live AI Agent
					</h1>
					<p className=" text-[#0f172a] !mb-1">
						Most business owners don’t need another software dashboard. They need faster responses, better lead
						filtering, and a practical way to turn website traffic into conversations. Getting started for WITZO is
						designed around that reality. Instead of building an AI agent from scratch, you sign up, enter your website
						URL, review what gets scraped, customize the chat widget, and embed a small script. That is the core
						workflow.
					</p>
					<p className=" text-[#0f172a] !mb-1">
						This approach matters because speed to deployment often determines adoption. According to HubSpot, 90
						percent of customers expect an immediate response when they have a support question. At the same time,
						Harvard Business Review reports that companies responding to leads within five minutes are 21 times more
						likely to qualify them. Static websites cannot meet those expectations. A properly deployed AI agent can.
					</p>
					<p className=" text-[#0f172a] !mb-1">
						What follows is a practical walkthrough of how WITZO moves from registration to live deployment, and what
						you should pay attention to along the way.
					</p>
				</div>
				<div className="flex-1 w-full max-w-lg relative group">
					<div className="absolute -inset-4 bg-gradient-to-tr from-violet-100 to-fuchsia-100 rounded-[32px] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
					<DashboardMock />
				</div>
			</motion.div>

			{/* Section 1: Scrape & Structure */}
			<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="relative order-2 lg:order-1">
					<ScrapingResultsMock />
				</motion.div>
				<motion.div {...fadeInUp} className="space-y-6 order-1 lg:order-2">
					<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">
						How WITZO Converts Your Website into an AI Agent
					</h2>
					<div className="space-y-4 text-slate-600 leading-relaxed text-sm">
						<p>
							WITZO turns your existing website content into a conversational AI agent by scraping, structuring, and
							indexing your pages for retrieval based responses.
						</p>
						<p>
							Instead of manually feeding FAQs or building decision trees, you provide your website URL. The platform
							scans publicly accessible pages, extracts readable content, and prepares it for training. You then see a
							list of the pages discovered, giving you visibility before proceeding.
						</p>
						<p className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 font-medium">
							That visibility is not cosmetic. Many chatbot tools train blindly on whatever they can access. In
							practice, that reduces answer quality. By showing scraped URLs before training, WITZO allows you to
							exclude irrelevant pages such as outdated blog posts, legal pages, or temporary landing pages.
						</p>
					</div>
				</motion.div>
			</section>

			{/* Section 2: Signup & Dashboard */}
			<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="relative order-2 lg:order-2">
					<DashboardMock />
				</motion.div>
				<motion.div {...fadeInUp} className="space-y-6 order-1 lg:order-1">
					<h2 className="section-title-h2 text-[#0f172a]  leading-tight">What Happens After You Sign Up</h2>
					<div className="space-y-1 text-slate-600 leading-relaxed text-sm">
						<p className="!mb-2">
							After registration, users are redirected to their dashboard where they can create their first AI agent and
							begin the setup process.
						</p>
						<p className="!mb-2">
							The account creation flow is intentionally lightweight. There is no server configuration or hosting setup
							required. Once inside the dashboard, you initiate agent creation by entering your website URL.
						</p>
						<p className="!mb-2">
							From there, WITZO begins scraping and preparing the content. Depending on site size, this can take a short
							period of time. A website with 20 to 50 pages typically completes quickly. Larger sites may require
							additional processing time.
						</p>
						<p className="!mb-2">
							You are not locked into the first scrape. If you update your website later, you can re scrape and retrain
							the agent.
						</p>
					</div>
					<div className="p-4 rounded-2xl bg-indigo-50 text-indigo-900 flex gap-4 items-start">
						<AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-2" />
						<p className="text-[12px] !mb-0">
							One nuance that often goes unmentioned: if your site uses heavy JavaScript rendering, ensure the pages are
							crawlable. AI training depends on accessible content. If search engines struggle to render your pages,
							scraping systems may as well.
						</p>
					</div>
				</motion.div>
			</section>

			{/* Section 3: Training */}
			<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-1">
					<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">How the Training Process Works</h2>
					<div className="space-y-4 text-[#0f172a] leading-relaxed text-sm">
						<p className="!mb-1">
							Training in WITZO means structuring your website content into a searchable knowledge base that the AI can
							reference during conversations.
						</p>
						<p className="!mb-1">
							The system does not memorize entire pages in a static way. It segments content and builds indexed
							representations. When a visitor asks a question, the AI retrieves relevant segments and generates a
							response grounded in your actual website.
						</p>
						<p className="!mb-1">
							This retrieval based structure reduces fabricated answers and keeps conversations tied to real business
							information. That is critical for credibility.
						</p>
						<p className="!mb-6">
							From a performance perspective, early monitoring matters. During the first few days, review conversation
							logs to see which questions trigger fallback responses. Those gaps often highlight either missing website
							content or pages that were not included during scraping.
						</p>

						<a href="#" className="bg-VariantBlack py-2 px-5 rounded-2xl text-white">
							structuring website content for chatbots
						</a>
					</div>
				</motion.div>
				<motion.div {...fadeInUp} className="relative order-1 lg:order-2">
					<div className="aspect-square bg-slate-50 rounded-[48px] border border-slate-100 flex items-center justify-center p-12 overflow-hidden relative">
						<div className="absolute inset-0 bg-gradient-radial from-violet-100/40 to-transparent" />
						<div className="grid grid-cols-3 gap-6 relative z-10 w-full max-w-sm">
							{[...Array(9)].map((_, i) => (
								<motion.div
									key={i}
									initial={{ opacity: 0.3, scale: 0.8 }}
									whileInView={{ opacity: 1, scale: 1 }}
									transition={{ delay: i * 0.05, duration: 1 }}
									className={`h-20 rounded-2xl border-2 ${i === 4 ? "bg-violet-600 border-violet-700 shadow-xl shadow-violet-200" : "bg-white border-gray-100 shadow-sm"} flex items-center justify-center`}
								>
									{i === 0 && <Globe className="w-8 h-8 text-blue-400 opacity-60" />}
									{i === 4 && <Cpu className="w-8 h-8 text-white animate-pulse" />}
									{i === 8 && <MessageSquare className="w-8 h-8 text-violet-400 opacity-60" />}
									{i !== 0 && i !== 4 && i !== 8 && <div className="w-8 h-1 bg-gray-50 rounded-full" />}
								</motion.div>
							))}
						</div>
					</div>
				</motion.div>
			</section>

			{/* Section 4: Widget Customization */}
			<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="relative order-1 lg:order-1">
					<CustomizerMock />

					<p className="mt-3 !mb-0">
						An implementation detail that improves performance: test widget contrast on mobile devices. Poor color
						contrast reduces usability, especially for older audiences.
					</p>
				</motion.div>
				<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-2">
					<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">How to Customize the Chat Widget</h2>
					<p className="text-slate-600 leading-relaxed text-sm">
						Once training completes, you can personalize the chat widget to match your brand identity.
					</p>
					<h6>WITZO allows you to modify:</h6>
					<div className="grid grid-cols-2 gap-4">
						{["Widget color", "Chatbot name", "Logo or image", "Welcome message", "Positioning on the screen"].map(
							(item, i) => (
								<div
									key={i}
									className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-white shadow-sm"
								>
									<Check className="w-4 h-4 text-[#0f172a]" />
									<span className="text-sm text-[#0f172a]">{item}</span>
								</div>
							),
						)}
					</div>
					<p>
						Design may seem secondary, but Stanford Web Credibility research shows that visual consistency directly
						affects perceived trust. If the widget feels disconnected from your brand, engagement drops.
					</p>
				</motion.div>
			</section>

			{/* Section 5: Embedding */}
			<section className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-1">
					<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">Embedding the AI Agent on Your Website</h2>
					<div className="space-y-4 text-slate-600 leading-relaxed text-sm">
						<p className="!mb-2">
							After customization, WITZO generates an embed script that can be placed in your website’s codebase.
						</p>
						<p className="!mb-2">
							This script is typically inserted before the closing body tag. For WordPress users, it can be added
							through a footer file or a header and footer plugin. For custom sites, developers place it within the
							global template.
						</p>

						<p className="!mb-2">
							The deployment is lightweight. There is no requirement for additional plugins unless your platform demands
							it.
						</p>
						<p className="!mb-2">
							Once added, the AI agent becomes active immediately. There is no additional activation sequence.
						</p>
						<p className="!mb-2">
							One realistic limitation to consider: if your website has strict content security policies, ensure the
							script domain is allowed. This is common in enterprise environments.
						</p>
					</div>
				</motion.div>
				<motion.div {...fadeInUp} className="relative order-1 lg:order-2">
					<EmbedCodeMock />
				</motion.div>
			</section>

			{/* Section 6: Managing & Monitoring */}
			<section className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
				<motion.div {...fadeInUp} className="relative order-1 lg:order-1">
					<AnalyticsMock />
				</motion.div>
				<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-2">
					<div className="inline-flex px-4 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest border border-slate-200">
						Section 06
					</div>
					<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">
						Managing and Monitoring <br /> Through the Dashboard
					</h2>
					<p className="text-slate-600 leading-relaxed text-sm">
						After going live, the dashboard becomes your control center for conversations, analytics, and updates.
					</p>
					<ul className="space-y-4 pt-2">
						{[
							{ label: "Conversation logs", icon: MessageSquare },
							{ label: "User questions", icon: HelpCircle },
							{ label: "Engagement volume", icon: BarChart3 },
							{ label: "Training source list", icon: Database },
						].map((item, i) => (
							<li key={i} className="flex items-center gap-4">
								<div className="w-8 h-8 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
									<item.icon className="w-4 h-4 text-violet-600" />
								</div>
								<span className="text-sm font-bold text-slate-700">{item.label}</span>
							</li>
						))}
					</ul>
					<p className="text-slate-500 text-xs italic font-medium pt-2">
						"Many founders discover recurring questions that were never clearly addressed on their service pages. The AI
						agent becomes a feedback mechanism."
					</p>
					<div className="mt-6 p-4 rounded-xl bg-violet-50 border border-violet-100 flex items-center gap-4">
						<div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-violet-600 font-black text-[10px]">
							88%
						</div>
						<p className="text-[11px] text-violet-800 font-medium leading-relaxed">
							According to Salesforce, <b>88 percent</b> of customers expect faster responses than in previous years.
							Monitoring ensures your AI meets this.
						</p>
					</div>
				</motion.div>
			</section>

			{/* Common Mistakes */}
			<motion.section {...fadeInUp} className="mb-40">
				<div className="rounded-[44px] bg-[#0f172a] p-12 lg:p-16 relative overflow-hidden">
					<div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-violet-600/10 to-transparent pointer-events-none" />
					<div className="flex items-center gap-4 mb-8">
						<div className="p-3 rounded-2xl bg-amber-500/20">
							<AlertTriangle className="w-6 h-6 text-amber-500" />
						</div>
						<h2 className="text-3xl lg:text-4xl font-black text-white ">Common Setup Mistakes to Avoid</h2>
					</div>
					<div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
						{[
							{ title: "Irrelevant Pages", desc: "Training on irrelevant pages reduces answer precision." },
							{ title: "Ignoring Fallback Data", desc: "Ignoring fallback data slows optimization." },
							{
								title: "Over-Customization",
								desc: "Over-customizing the welcome message can make the chatbot feel scripted.",
							},
							{
								title: "Sales Alignment",
								desc: "Failing to align sales teams with AI-generated leads weakens the effort.",
							},
						].map((m, i) => (
							<div key={i} className="space-y-2">
								<h4 className="text-violet-400 font-bold  text-lg">{m.title}</h4>
								<p className="text-indigo-200/60 text-sm leading-relaxed">{m.desc}</p>
							</div>
						))}
					</div>
					<p className="mt-12 text-indigo-300 text-sm font-medium border-t border-white/5 pt-8 italic leading-relaxed">
						Clarity in workflow matters as much as the technology itself.
					</p>
				</div>
			</motion.section>

			{/* FAQ Section */}
			<section className="mb-32">
				<div className="text-center mb-16 space-y-4">
					<h2 className="text-5xl font-black text-gray-900 ">FAQ</h2>
				</div>

				<Accordion type="single" collapsible className="w-full space-y-4">
					{[
						{
							q: "How long does it take to set up WITZO?",
							a: "Most small to mid-sized websites can go live within 3 to 5 minutes, depending on page count and customization needs.",
						},
						{
							q: "Will scraping affect my website performance?",
							a: "No. Scraping occurs during setup and does not impact live website speed after deployment.",
						},
						{
							q: "Can I update the AI if I change my website content?",
							a: "Yes. You can re-scrape and retrain your agent whenever you add or modify pages.",
						},
						{
							q: "Do I need coding knowledge to embed the script?",
							a: "Basic access to your website’s code or CMS is enough. A developer may help if you use custom frameworks or strict security policies.",
						},
						{
							q: "How do I improve answer accuracy over time?",
							a: "Review conversation logs regularly, refine training sources, and remove irrelevant pages. Early iteration significantly improves long-term performance.",
						},
					].map((item, i) => (
						<AccordionItem
							key={i}
							value={`item-${i}`}
							className="border border-gray-100 rounded-3xl bg-white shadow-sm overflow-hidden px-8 py-2"
						>
							<AccordionTrigger className="text-lg font-bold text-slate-800 hover:text-violet-600 hover:no-underline ">
								{item.q}
							</AccordionTrigger>
							<AccordionContent className="text-slate-500 leading-relaxed font-medium pb-6 pt-2">
								{item.a}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</section>

			{/* Summary Footer */}
			<motion.div
				{...fadeInUp}
				className="p-12 rounded-[48px] bg-gradient-to-br from-violet-600 to-indigo-700 text-center space-y-8 relative overflow-hidden"
			>
				<h2 className="text-4xl font-black text-white  relative z-10">Summary</h2>
				<p className="max-w-3xl mx-auto text-violet-100 text-lg relative z-10 leading-relaxed">
					Getting started for WITZO is intentionally practical. Register. Add your website URL. Review scraped pages.
					Train the AI. Customize the widget. Embed the script. Monitor performance.
				</p>
				<p className="max-w-2xl mx-auto text-violet-200/80 text-sm relative z-10 leading-relaxed italic">
					The system works best when treated as a structured extension of your website, not a decorative feature. A
					disciplined approach ensures automation supports real business outcomes.
				</p>
				<div className="pt-4 flex justify-center gap-4">
					<Button className="h-14 px-8 rounded-2xl bg-white text-violet-700 font-bold hover:bg-violet-50 shadow-2xl">
						Start Your 5-Minute Setup
					</Button>
				</div>
			</motion.div>
		</div>
	);
}
