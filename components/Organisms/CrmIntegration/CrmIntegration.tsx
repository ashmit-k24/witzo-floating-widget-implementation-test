"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ShieldCheck,
	Settings2,
	Database,
	ArrowRight,
	AlertCircle,
	UserPlus,
	RefreshCcw,
	Layout,
	Mail,
	Star,
	CheckCircle2,
	MousePointer2,
} from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const CrmIntegration = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 pb-8 md:mb-12">
				<h1 className="section-title-h1 mb-3">CRM Integrations (Enterprise)</h1>
				<p className="text-gray-600 text-lg leading-relaxed">
					CRM integration is available on the Enterprise plan, but connector-specific implementations are not fully
					exposed in the dashboard.
				</p>
			</motion.div>

			{/* Capability Gating */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Capability Gating</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">CRM integration is restricted to Enterprise.</p>
					<div className="mx-2 px-3 py-2 bg-amber-50 rounded-lg border border-amber-200/90 inline-flex items-center gap-2">
						<ShieldCheck size={16} className="text-amber-800" />
						<span className="text-sm text-amber-800 font-semibold">
							Plan Restriction: Available on Enterprise only.
						</span>
					</div>
					<p className="text-gray-600 italic text-sm">
						Free and Basic plans do not include CRM integration capability.
					</p>
				</div>
			</motion.section>

			{/* Implementation Status */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Implementation Status</h2>
				<div className="space-y-6">
					<p className="text-gray-700 font-medium">The system supports CRM integration at capability level. However:</p>
					<div className="space-y-1">
						{[
							{
								text: "Pre-built connectors (e.g., HubSpot, Salesforce) are not fully surfaced as plug-and-play dashboard options.",
							},
							{ text: "Mapping workflows are not exposed as a complete self-serve interface." },
							{ text: "CRM integration requires implementation configuration aligned with your Enterprise setup." },
						].map((item, i) => (
							<div key={i} className="flex items-center gap-4 p-1 ml-3 transition-colors">
								<span>
									<CheckCircle2 size={16} />
								</span>
								<p className="text-sm font-medium text-gray-700 leading-relaxed !mb-0">{item.text}</p>
							</div>
						))}
					</div>
				</div>
			</motion.section>

			{/* Mapping Considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-10">Mapping Considerations</h2>
				<div className="space-y-15">
					{/* 1. Lead Field Mapping */}
					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								1
							</div>
							<h3 className="text-lg font-bold text-black">Lead Field Mapping</h3>
						</div>
						<div className="pl-11 space-y-4">
							<p className="text-gray-700 text-sm font-medium leading-relaxed mb-6">
								Match Witzo Lead storage fields with your CRM fields:
							</p>
							<div className="grid grid-cols-2 md:grid-cols-5 gap-3">
								{[
									{ text: "Name", icon: <UserPlus size={14} /> },
									{ text: "Email", icon: <Mail size={14} /> },
									{ text: "Phone", icon: <UserPlus size={14} /> },
									{ text: "Message summary", icon: <Layout size={14} /> },
									{ text: "Timestamp", icon: <Database size={14} /> },
								].map((item, i) => (
									<div key={i} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200/90 rounded-md">
										<div className="text-black">{item.icon}</div>
										<span className="text-xs font-bold text-black">{item.text}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* 2. Duplicate Handling */}
					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								2
							</div>
							<h3 className="text-lg font-bold text-black">Duplicate Handling</h3>
						</div>
						<div className="pl-11 space-y-4">
							<p className="text-gray-700 text-sm font-medium leading-relaxed">Define how duplicates are treated:</p>
							<div className="flex flex-wrap gap-6">
								{["Overwrite", "Merge", "Ignore"].map((item, i) => (
									<div key={i} className="flex items-center gap-2 text-gray-700">
										<CheckCircle2 size={16} className="text-black" />
										<span className="text-sm font-semibold">{item}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* 3. Follow-Up Ownership */}
					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								3
							</div>
							<h3 className="text-lg font-bold text-black">Follow-Up Ownership</h3>
						</div>
						<div className="pl-11 space-y-4">
							<p className="text-gray-700 text-sm font-medium leading-relaxed">Determine:</p>
							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
								{["Which sales pipeline", "Which assigned user", "Which lifecycle stage"].map((item, i) => (
									<div
										key={i}
										className="p-3 bg-white border border-gray-200 rounded-lg flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
									>
										<div className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
										<span className="text-xs font-bold text-black uppercase tracking-wider">{item}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					{/* 4. Data Sync Direction */}
					<div className="space-y-4">
						<div className="flex items-center gap-3">
							<div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 border border-gray-200 text-black font-bold text-sm -mt-4">
								4
							</div>
							<h3 className="text-lg font-bold text-black">Data Sync Direction</h3>
						</div>
						<div className="pl-11 space-y-4">
							<div className="bg-blue-50/50 border border-blue-100 p-4 rounded-lg">
								<p className="text-sm text-blue-900 leading-relaxed font-medium">
									Current focus is outbound lead push from Witzo to CRM.
								</p>
							</div>
							<p className="text-gray-600 text-sm italic font-medium">
								Two-way sync behavior must be defined in implementation scope.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space p-8 bg-amber-50 rounded-2xl border border-amber-200/90">
				<div className="flex items-start gap-4 mb-8 border-b border-amber-200/50 pb-4">
					<AlertCircle className="text-amber-700 shrink-0 mt-1" size={24} />
					<h2 className="text-xl font-bold text-black !mb-0">Important Notes or Limitations</h2>
				</div>
				<ul className="space-y-6">
					{[
						"CRM integration UI is not fully productized in the dashboard.",
						"Connector-specific configuration may require Enterprise onboarding setup.",
						"Mapping screens are not currently exposed as a dedicated configuration module.",
					].map((note, i) => (
						<li key={i} className="flex gap-4 items-start">
							<ArrowRight size={18} className="text-amber-700 shrink-0 mt-0.5" />
							<p className="!mb-0 leading-relaxed text-black text-sm font-medium">{note}</p>
						</li>
					))}
				</ul>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "Understanding Leads", slug: "view-leads", icon: <UserPlus size={18} /> },
						{ title: "Auto Follow-Up Email", slug: "follow-up-emails", icon: <Mail size={18} /> },
						{ title: "Enterprise Plan Features", slug: "plan-comparison", icon: <Star size={18} /> },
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

export default CrmIntegration;
