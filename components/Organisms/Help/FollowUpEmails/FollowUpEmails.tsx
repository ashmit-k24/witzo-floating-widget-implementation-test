"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Mail,
	CheckCircle2,
	ShieldCheck,
	History,
	FileSearch,
	AlertCircle,
	ArrowRight,
	Ban,
	FileEdit,
	Settings,
	ShieldAlert,
	Clock,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const FollowUpEmails = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Auto Follow-Up Emails (Basic & Enterprise)</h1>
				<p className="text-gray-600 text-lg">Automatically send one follow-up email after a lead is captured.</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					When enabled, Witzo sends an automatic follow-up email to captured leads. This works only if the lead provides
					a valid email address.
				</p>
			</motion.section>

			{/* When Emails Are Sent */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">When Emails Are Sent</h2>
				<p className="text-gray-700 font-medium mb-4">A follow-up email is sent when:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "A lead is captured with a valid email address.", icon: <CheckCircle2 size={16} /> },
						{ text: "Your plan includes auto follow-up capability.", icon: <ShieldCheck size={16} /> },
						{ text: "No previous follow-up was sent to that lead.", icon: <History size={16} /> },
						{ text: "The system checks follow_up_sent_at before sending.", icon: <FileSearch size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<div className="mx-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200/90 inline-flex items-center gap-2">
					<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
					<span className="text-sm text-black font-medium">Available on Basic, Standard and Enterprise only.</span>
				</div>
			</motion.section>

			{/* How Duplicates Are Prevented */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">How Duplicates Are Prevented</h2>
				<p className="text-gray-700 mb-4">Witzo prevents duplicate follow-ups by:</p>
				<ul className="space-y-1">
					{[
						{ text: "Checking if the email was already sent", icon: <FileSearch size={16} /> },
						{ text: "Storing a timestamp for sent follow-ups", icon: <Clock size={16} /> },
						{ text: "Blocking repeat sends for the same lead", icon: <Ban size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<p className="mt-6 text-gray-700 leading-relaxed">This ensures one follow-up per lead entry.</p>
			</motion.section>

			{/* Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Limitations</h2>
				<div>
					<ul className="divide-y divide-gray-100">
						{[
							{ text: "Only one automated follow-up per lead", icon: <Ban size={16} /> },
							{ text: "No advanced email sequencing", icon: <AlertCircle size={16} /> },
							{ text: "No custom email editor panel currently available", icon: <FileEdit size={16} /> },
							{ text: "Email sending depends on configured mail service", icon: <Settings size={16} /> },
							{
								text: "If email delivery fails due to invalid address, it is not retried automatically.",
								icon: <ShieldAlert size={16} />,
							},
						].map((item, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors text-gray-700 font-medium"
							>
								{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
									className: "text-gray-700 shrink-0",
								})}
								{item.text}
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
						{ title: "Viewing and Managing Leads", slug: "view-leads" },
						{ title: "Understanding Plans and Limits", slug: "usage-limits" },
						{ title: "Fallback Lead Form Guide", slug: "what-is-conversation" },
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

export default FollowUpEmails;
