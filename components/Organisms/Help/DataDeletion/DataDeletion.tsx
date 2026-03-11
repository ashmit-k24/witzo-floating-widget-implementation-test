"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Trash2,
	ShieldCheck,
	FileText,
	Globe,
	History,
	UserX,
	MessageSquare,
	Database,
	AlertCircle,
	ArrowRight,
	CheckCircle2,
	Ban,
	Lock,
	Scale,
	Gavel,
	ShieldAlert,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const DataDeletion = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Data Deletion and GDPR Considerations</h1>
				<p className="text-gray-600 text-lg">
					Witzo allows deletion of knowledge sources, chats, and key resources, but GDPR compliance requires operational
					and legal processes beyond code.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<div className="space-y-4">
					<p className="text-gray-700 leading-relaxed">
						Data removal is supported at resource level. Full regulatory compliance requires policy, documentation, and
						workflow controls outside the application.
					</p>
				</div>
			</motion.section>

			{/* Deleting Data Sources */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Deleting Data Sources</h2>
				<p className="text-gray-700 mb-4 leading-relaxed">You can delete:</p>
				<ul className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-6">
					{[
						{ text: "Website URLs", icon: <Globe size={16} /> },
						{ text: "Individual scraped pages", icon: <FileText size={16} /> },
						{ text: "Uploaded documents", icon: <FileText size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-black shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<div className="space-y-4">
					<p className="text-gray-700 leading-relaxed">
						Deletion removes indexed content and prevents it from being used in future responses.
					</p>
					<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
						<span className="text-sm text-blue-900 font-medium">Retraining may be required after cleanup.</span>
					</div>
				</div>
			</motion.section>

			{/* Deleting Chats */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Deleting Chats</h2>
				<p className="text-gray-700 mb-4 leading-relaxed">
					Chat records and session data can be removed through backend resource deletion endpoints. Deletion removes:
				</p>
				<ul className="space-y-1 mb-6">
					{[
						{ text: "Conversation history", icon: <History size={16} /> },
						{ text: "Associated summaries", icon: <MessageSquare size={16} /> },
						{ text: "Lead-linked chat references", icon: <UserX size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-black shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<p className="text-gray-700 text-sm italic">
					Plan-based history limits affect visibility, not underlying storage logic.
				</p>
			</motion.section>

			{/* Account Deletion Workflow */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Account Deletion Workflow</h2>
				<p className="text-gray-700 mb-6 leading-relaxed">
					A complete self-serve account deletion flow is not fully productized in the current repository. For full
					account purge, a cascading deletion workflow should include:
				</p>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-8">
					{[
						{ text: "User account removal", icon: <UserX size={16} /> },
						{ text: "Widget removal", icon: <Trash2 size={16} /> },
						{ text: "Knowledge cleanup", icon: <Database size={16} /> },
						{ text: "Leads deletion", icon: <Trash2 size={16} /> },
						{ text: "Conversation cleanup", icon: <MessageSquare size={16} /> },
						{ text: "Session cleanup", icon: <History size={16} /> },
					].map((item, i) => (
						<div
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-black shrink-0",
							})}
							{item.text}
						</div>
					))}
				</div>
				<div className="mx-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200/90 inline-flex items-center gap-2">
					<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Status:</span>
					<span className="text-sm text-black font-medium">
						This feature is not currently available in the dashboard.
					</span>
				</div>
			</motion.section>

			{/* GDPR Compliance Considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">GDPR Compliance Considerations</h2>
				<div className="space-y-8">
					<div>
						<p className="text-gray-700 mb-4 font-medium">GDPR compliance requires:</p>
						<ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
							{[
								{ text: "Legal basis for processing", icon: <Gavel size={16} /> },
								{ text: "Data retention policy", icon: <History size={16} /> },
								{ text: "Data Processing Agreement (DPA)", icon: <FileText size={16} /> },
								{ text: "Data access requests handling", icon: <UserX size={16} /> },
								{ text: "Deletion request audit logs", icon: <ShieldCheck size={16} /> },
							].map((item, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
								>
									{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
										className: "text-blue-600 shrink-0",
									})}
									{item.text}
								</li>
							))}
						</ul>
					</div>

					<div className="bg-gray-50 p-6 rounded-2xl border border-gray-200/90">
						<p className="text-black font-bold mb-4 flex items-center gap-2">
							<ShieldAlert size={18} className="text-amber-600" />
							Application-level deletion alone does not equal GDPR compliance.
						</p>
						<p className="text-gray-700 mb-4">Compliance depends on:</p>
						<ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
							{["Hosting region", "Operational processes", "Legal documentation", "Internal governance"].map(
								(item, i) => (
									<li
										key={i}
										className="flex items-center gap-4 p-2 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0 text-sm"
									>
										<CheckCircle2 size={14} className="text-black shrink-0" />
										{item}
									</li>
								),
							)}
						</ul>
					</div>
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
							"Full account deletion workflow is not currently exposed in the dashboard.",
							"Data retention timelines must be defined by your organization.",
							"Compliance requires both technical and legal alignment.",
						].map((note, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
							>
								<ArrowRight size={16} className="text-amber-700 shrink-0" />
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
						{ title: "Is My Data Secure?", slug: "data-security" },
						{ title: "Data Storage and Hosting", slug: "data-storage" },
						{ title: "Conversations and Usage Limits", slug: "usage-limits" },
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

export default DataDeletion;
