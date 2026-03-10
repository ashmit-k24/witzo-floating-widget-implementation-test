"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Layout,
	ArrowRight,
	Table as TableIcon,
	User,
	Mail,
	Phone,
	Calendar,
	MousePointer2,
	MessageSquare,
	CheckCircle2,
	RefreshCcw,
	AlertCircle,
	ShieldAlert,
	Database,
	FileText,
	TrendingUp,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const ViewLeads = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 pb-8">
				<h1 className="section-title-h1 mb-3">Viewing and Managing Leads</h1>
				<p className="text-gray-600 text-lg">View, review, and update captured visitor leads from your dashboard.</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					When a visitor shares contact details through the widget or fallback lead form, Witzo stores that information
					in the Leads section. You can review the conversation context, update status, and track follow-ups from one
					place.
				</p>
			</motion.section>

			{/* 1. Open the Leads dashboard */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">1. Open the Leads dashboard</h2>
				<div className="bg-white mb-8 flex items-center gap-4">
					<Layout size={18} className="text-gray-700 shrink-0" />
					<span className="text-gray-700 font-medium">
						Go to <span className="font-bold text-black">Dashboard &rarr; Leads</span>
					</span>
				</div>

				<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4 shadow-sm">
						<span className="text-sm font-medium italic px-6 text-center">
							Leads dashboard main table showing Name, Email, Status, Date columns. (Screenshot: Leads dashboard main
							table showing Name, Email, Status, Date columns.)
						</span>
					</div>
					<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
						UI REFERENCE: LEADS DASHBOARD
					</p>
				</div>

				<p className="mt-8 text-gray-700 font-medium mb-4">You will see a list of all captured leads with:</p>
				<ul className="grid grid-cols-1 gap-1">
					{[
						{ label: "Name", icon: <User size={16} /> },
						{ label: "Email", icon: <Mail size={16} /> },
						{ label: "Phone (if provided)", icon: <Phone size={16} /> },
						{ label: "Status", icon: <TrendingUp size={16} /> },
						{ label: "Created date", icon: <Calendar size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium border-none"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							{item.label}
						</li>
					))}
				</ul>
			</motion.section>

			{/* 2. Review Lead Fields */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">2. Review Lead Fields</h2>
				<div className=" bg-white mb-8 flex items-center gap-4">
					<MousePointer2 size={18} className="text-gray-700 shrink-0" />
					<span className="text-gray-700 font-medium">Click any lead to open detailed view.</span>
				</div>

				<p className="text-gray-700 font-medium mb-4">You can view:</p>
				<ul className="grid grid-cols-1 gap-1 mb-12">
					{[
						{ label: "Contact details", icon: <User size={16} /> },
						{ label: "Source (chat or fallback lead form)", icon: <Database size={16} /> },
						{ label: "Conversation reference", icon: <MessageSquare size={16} /> },
						{ label: "Follow-up status", icon: <RefreshCcw size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							{item.label}
						</li>
					))}
				</ul>

				<div className="pt-6 pb-2">
					<p className="text-gray-700 font-medium mb-4">Lead storage is plan-based.</p>
					<div className="p-6 bg-gray-50 border border-gray-200/90 rounded-2xl">
						<div className="flex items-start gap-3 mb-4">
							<ShieldAlert className="text-gray-700 mt-1 shrink-0" size={20} />
							<h3 className="text-lg font-bold text-black !mb-0">Plan Restriction</h3>
						</div>
						<ul className="space-y-1">
							{[
								{ plan: "Free", limit: "3 leads" },
								{ plan: "Basic", limit: "10 leads" },
								{ plan: "Enterprise", limit: "Unlimited" },
							].map((item, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium"
								>
									<span className="font-bold text-black w-24">{item.plan}:</span>
									{item.limit}
								</li>
							))}
						</ul>
						<p className="mt-4 text-xs text-gray-500 italic mb-0">(See plan details in Witzo Desc)</p>
					</div>
				</div>
			</motion.section>

			{/* 3. View Chat Summary */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">3. View Chat Summary</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">Each lead includes a short AI-generated chat summary.</p>
					<div>
						<p className="text-black font-bold mb-4">This summary explains:</p>
						<ul className="space-y-1">
							{[
								{ label: "Visitor intent", icon: <FileText size={16} /> },
								{ label: "Main question asked", icon: <MessageSquare size={16} /> },
								{ label: "Product/service interest", icon: <TrendingUp size={16} /> },
							].map((item, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
								>
									{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
										className: "text-gray-700 shrink-0",
									})}
									{item.label}
								</li>
							))}
						</ul>
					</div>
					<p className="text-gray-700 leading-relaxed">
						It helps you understand context without reading the full conversation.
					</p>
				</div>
			</motion.section>

			{/* 4. Update Lead Status */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">4. Update Lead Status</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">Each lead includes status tracking.</p>
					<div>
						<p className="text-black font-bold mb-4">Common statuses:</p>
						<ul className="space-y-1">
							{[
								{ status: "New", icon: <CheckCircle2 size={16} /> },
								{ status: "Contacted", icon: <RefreshCcw size={16} /> },
								{ status: "Converted", icon: <TrendingUp size={16} /> },
							].map((item, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
								>
									{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
										className: "text-gray-700 shrink-0",
									})}
									{item.status}
								</li>
							))}
						</ul>
					</div>
					<p className="text-gray-700 leading-relaxed">
						Updating status helps your team track progress and avoid duplicate outreach.
					</p>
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
							"CSV or Excel export is not currently available.",
							"Deleting a lead permanently removes it from storage.",
							"Lead capture from fallback form is disabled on Free plan.",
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
					<div className="mx-2 px-3 py-2 bg-white rounded-lg border border-amber-200 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
						<span className="text-sm text-black font-medium">
							Fallback lead form is available on Basic and Enterprise only.
						</span>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "How Fallback Lead Form Works", slug: "fallback-lead-form" },
						{ title: "Understanding Conversation Limits", slug: "usage-limits" },
						{ title: "Auto Follow-Up Emails Explained", slug: "auto-follow-up" },
					].map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<h4 className="text-base text-gray-900 mb-4 group-hover:text-black font-medium transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
								View Guide <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
							</div>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default ViewLeads;
