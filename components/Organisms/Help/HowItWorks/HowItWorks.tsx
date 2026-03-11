"use client";

import React from "react";
import {
	UserPlus,
	Globe,
	Database,
	MessageSquare,
	Activity,
	Users,
	AlertTriangle,
	ArrowRight,
	Zap,
	Search,
	BarChart3,
	Key,
	CheckCircle2,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const HowItWorks = () => {
	return (
		<div id="how-it-works" className="max-w-[1100px] mx-auto pb-32 text-left overflow-hidden text-slate-900">
			{/* Page Hero */}
			<header className="border-b border-slate-200 md:pb-6 mb-8">
				<h1 className="text-3xl font-bold tracking-tight mb-4">How Witzo Works (Pipeline Overview)</h1>
				<p className="text-lg text-slate-600 leading-relaxed font-normal">
					Understand what happens from signup to AI response, usage tracking, and lead capture.
				</p>
			</header>

			{/* Overview Section */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-4 border-b border-slate-100 pb-2">Overview</h2>
				<div className="space-y-4 max-w-4xl">
					<p className="text-slate-700 leading-relaxed font-medium">
						Witzo follows a structured pipeline. From account creation to AI response generation, every step is tracked
						and validated. This ensures your widget answers accurately and respects plan limits.
					</p>
				</div>
			</section>

			{/* Pipeline Steps Table */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">Execution Pipeline</h2>
				<div className="border border-slate-200 overflow-hidden rounded-md">
					<Table>
						<TableHeader className="bg-slate-50">
							<TableRow>
								<TableHead className="w-[80px] text-slate-900 font-semibold px-6">Step</TableHead>
								<TableHead className="w-1/4 text-slate-900 font-semibold px-6">Phase</TableHead>
								<TableHead className="text-slate-900 font-semibold px-6">Details</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{
									phase: "Account Creation",
									icon: <UserPlus size={16} className="text-slate-600" />,
									details:
										"Create account via Email OTP or Google login. First-time users are guided through a setup flow.",
								},
								{
									phase: "Widget Creation",
									icon: <Key size={16} className="text-slate-600" />,
									details:
										"A unique widget key is generated to connect your site, validate usage, and route conversations.",
								},
								{
									phase: "Website Scraping",
									icon: <Search size={16} className="text-slate-600" />,
									details: "Witzo crawls submitted URLs, extracts readable text, and filters unsupported pages.",
								},
								{
									phase: "Indexing (RAG)",
									icon: <Database size={16} className="text-slate-600" />,
									details: "Content is broken into chunks, converted to vector embeddings, and indexed for retrieval.",
								},
								{
									phase: "Response Generation",
									icon: <Zap size={16} className="text-slate-600" />,
									details: "AI retrieves relevant knowledge chunks and generates grounded answers for visitors.",
								},
								{
									phase: "Usage Tracking",
									icon: <Activity size={16} className="text-slate-600" />,
									details: "Each conversation deducts from the monthly limit and updates usage records.",
								},
								{
									phase: "Lead Extraction",
									icon: <Users size={16} className="text-slate-600" />,
									details:
										"Contact details shared during chats are stored in the dashboard. Fallback forms activate when limits are reach.",
								},
								{
									phase: "Analytics",
									icon: <BarChart3 size={16} className="text-slate-600" />,
									details: "Track total conversations, usage trends, and lead activity in the dashboard.",
								},
							].map((step, i) => (
								<TableRow key={i} className="border-b border-slate-100 last:border-0">
									<TableCell className="font-bold text-slate-500 px-6 py-4">{i + 1}</TableCell>
									<TableCell className="font-bold text-slate-900 px-6 py-4">
										<div className="flex items-center gap-2 text-sm uppercase tracking-tight">
											{step.icon}
											{step.phase}
										</div>
									</TableCell>
									<TableCell className="text-slate-600 leading-relaxed text-sm px-6 py-4">{step.details}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</section>

			{/* Query Lifecycle */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">Visitor Query Lifecycle</h2>
				<div className="space-y-6">
					<div className="border border-slate-200 overflow-hidden rounded-md">
						<Table>
							<TableBody>
								{[
									{
										text: "Widget sends message to Witzo backend",
										icon: <MessageSquare size={14} className="text-slate-600" />,
									},
									{ text: "System verifies widget key", icon: <Key size={14} className="text-slate-600" /> },
									{ text: "Plan limit check runs", icon: <Activity size={14} className="text-slate-600" /> },
									{ text: "Knowledge retrieval runs", icon: <Search size={14} className="text-slate-600" /> },
									{ text: "AI generates grounded answer", icon: <Zap size={14} className="text-slate-600" /> },
									{ text: "Usage is recorded", icon: <Database size={14} className="text-slate-600" /> },
									{ text: "Response appears in widget", icon: <CheckCircle2 size={14} className="text-slate-600" /> },
								].map((step, i) => (
									<TableRow
										key={i}
										className="border-b border-slate-50 last:border-0 hover:bg-slate-50/20 transition-colors"
									>
										<TableCell className="w-[80px] text-[10px] font-bold text-slate-500 uppercase px-6">
											Step {i + 1}
										</TableCell>
										<TableCell className="w-[40px] text-slate-400 px-2">{step.icon}</TableCell>
										<TableCell className="text-slate-700 font-bold text-sm px-6">{step.text}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>

					<div className="pt-6 border-t border-slate-100">
						<div className="flex items-center gap-2 text-red-600 font-bold text-[10px] uppercase tracking-widest mb-4">
							<AlertTriangle size={14} />
							If limit is exceeded:
						</div>
						<ul className="space-y-4 max-w-3xl !pl-0">
							<li className="flex gap-4">
								<div className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2 py-0.5 rounded h-fit uppercase">
									Chat Blocked
								</div>
								<p className="text-slate-600 text-sm font-medium leading-relaxed">
									New requests will not be processed until the next cycle.
								</p>
							</li>
							<li className="flex gap-4">
								<div className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2 py-0.5 rounded h-fit uppercase">
									Lead Form
								</div>
								<p className="text-slate-600 text-sm font-medium leading-relaxed">
									Fallback lead form may appear if supported (Basic/Enterprise).
								</p>
							</li>
						</ul>
					</div>
				</div>
			</section>

			{/* Retraining Section */}
			<section className="section-space">
				<h2 className="text-xl font-semibold mb-6 border-b border-slate-100 pb-2">How Retraining Works</h2>
				<div className="space-y-8">
					<div className="grid md:grid-cols-3 gap-8">
						{[
							{ t: "Step 1", d: "Go to Dashboard → Data Sources" },
							{ t: "Step 2", d: "Update or remove URLs" },
							{ t: "Step 3", d: "Click retrain" },
						].map((s, i) => (
							<div key={i} className="space-y-2 pb-4 border-b border-slate-50 ">
								<p className="text-[10px] font-medium text-slate-300 uppercase tracking-widest">{s.t}</p>
								<p className="font-bold text-slate-900 border-l-4 bg-gray-50 py-2 border-gray-600 pl-4">{s.d}</p>
							</div>
						))}
					</div>
					<div className="pt-6 border-t border-slate-100">
						<p className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-6">Behind the scenes, Witzo:</p>
						<div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
							{["Re-scrapes content", "Re-chunks updated data", "Rebuilds index", "Replaces outdated knowledge"].map(
								(item, i) => (
									<div key={i} className="flex gap-3 text-sm text-slate-600 items-center">
										<CheckCircle2 size={14} className="text-slate-500" />
										<span className="font-medium">{item}</span>
									</div>
								),
							)}
						</div>
					</div>
				</div>
			</section>

			{/* Important Notes */}
			<section className="section-space !pb-0">
				<h2 className="text-xl font-semibold mb-8 border-b border-slate-100 pb-2">Important Notes</h2>
				<div className="space-y-8">
					<ul className="grid md:grid-cols-2 gap-x-12 gap-y-6">
						{[
							"Private or password-protected pages are not scraped by default.",
							"Multilingual support depends on source content quality.",
							"AI tone configuration is managed internally.",
							"CRM integration is Enterprise-only.",
						].map((note, i) => (
							<li key={i} className="flex gap-4 items-start">
								<ArrowRight size={14} className="mt-1 shrink-0 text-slate-500" />
								<span className="text-sm text-slate-600 font-medium leading-relaxed">{note}</span>
							</li>
						))}
					</ul>
				</div>
			</section>
		</div>
	);
};

export default HowItWorks;
