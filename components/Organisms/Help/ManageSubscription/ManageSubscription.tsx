"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Activity,
	AlertCircle,
	ArrowRight,
	Ban,
	CheckCircle2,
	Clock,
	CreditCard,
	Database,
	FileText,
	Globe,
	Layout,
	Mail,
	Phone,
	ShieldAlert,
	ShieldCheck,
	TrendingUp,
	XCircle,
	Zap,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const ManageSubscription = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Subscription Management and Cancellation</h1>
				<p className="text-gray-600 text-lg">
					Understand how your subscription status works and what happens when you cancel your Witzo plan.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<div className="space-y-8">
					<p className="text-gray-700 leading-relaxed">
						Your subscription determines your active plan, feature access, and usage limits.
					</p>
					<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
						<span className="text-sm text-blue-900 font-medium">
							Subscription-related status fields exist in the current implementation (Witzo Desc).
						</span>
					</div>
				</div>
			</motion.section>

			{/* Plan Status */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Plan Status</h2>
				<p className="text-gray-700 mb-4 font-medium">Your account can have one of the following statuses:</p>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-8">
					{[
						{ status: "Active", icon: <CheckCircle2 size={16} />, color: "text-green-600" },
						{ status: "Past due", icon: <AlertCircle size={16} />, color: "text-amber-600" },
						{ status: "Cancelled", icon: <XCircle size={16} />, color: "text-gray-600" },
					].map((item, i) => (
						<div
							key={i}
							className="flex items-center gap-4 p-3 border border-gray-100/90 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: `${item.color} shrink-0`,
							})}
							{item.status}
						</div>
					))}
				</div>

				<div className="mb-8">
					<p className="text-gray-700 mb-4">You can check your plan status in:</p>
					<div className="bg-white p-4 border border-gray-200/90 rounded-lg flex items-center gap-4">
						<Layout size={18} className="text-black shrink-0" />
						<span className="font-medium">
							Dashboard &rarr; <span className="font-bold">Billing</span>
						</span>
					</div>
				</div>

				<p className="text-black font-bold mb-4">Your active plan determines:</p>
				<ul className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-8">
					{[
						{ text: "Page limits", icon: <Globe size={16} /> },
						{ text: "Document limits", icon: <FileText size={16} /> },
						{ text: "Lead storage", icon: <Phone size={16} /> },
						{ text: "Feature access", icon: <Zap size={16} /> },
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-black shrink-0",
							})}
							{item.text}
						</li>
					))}
				</ul>
				<p className="text-gray-700 leading-relaxed italic">
					If payment fails, plan access may be restricted depending on billing configuration.
				</p>
			</motion.section>

			{/* Cancellation Behavior */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Cancellation Behavior</h2>
				<p className="text-gray-700 font-medium mb-4">To cancel your subscription:</p>
				<ol className="space-y-1 mb-8">
					{["Go to Dashboard → Billing.", "Select Cancel Subscription.", "Confirm cancellation."].map((step, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							<span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-[10px] font-bold text-black shrink-0">
								{i + 1}
							</span>
							{step}
						</li>
					))}
				</ol>

				<p className="text-black font-bold mb-4">After cancellation:</p>
				<ul className="space-y-1 mb-8">
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<Clock size={16} className="text-black shrink-0" />
						Your plan remains active until the end of the current billing cycle.
					</li>
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<TrendingUp size={16} className="text-black shrink-0" />
						At cycle end, your account reverts to the Free plan limits.
					</li>
				</ul>

				<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
					<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
					<span className="text-sm text-blue-900 font-medium">
						Cancellation status fields exist in the current subscription schema (Witzo Desc).
					</span>
				</div>
			</motion.section>

			{/* Data Impact After Cancellation */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Data Impact After Cancellation</h2>
				<p className="text-gray-700 leading-relaxed mb-6">When your plan reverts to Free:</p>

				<div className="space-y-8">
					<div>
						<h3 className="text-black font-bold mb-3">Pages</h3>
						<p className="text-gray-700 leading-relaxed mb-3">If you trained more than 15 pages:</p>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								Only the first 15 remain within Free limits.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<Ban size={16} className="text-black shrink-0" />
								Additional pages may not be accessible for retraining until upgrade.
							</li>
						</ul>
					</div>

					<div>
						<h3 className="text-black font-bold mb-3">Documents</h3>
						<p className="text-gray-700 leading-relaxed mb-3">If you uploaded more than 4 documents:</p>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								Only 4 remain within Free limits.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<Ban size={16} className="text-black shrink-0" />
								Extra documents are not processed further unless you upgrade again.
							</li>
						</ul>
					</div>

					<div>
						<h3 className="text-black font-bold mb-3">Leads</h3>
						<p className="text-gray-700 leading-relaxed mb-3">If you stored more than 3 leads:</p>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								Existing leads remain visible.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<Ban size={16} className="text-black shrink-0" />
								New leads beyond Free limit are not stored.
							</li>
						</ul>
					</div>

					<div>
						<h3 className="text-black font-bold mb-3">Conversations</h3>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<TrendingUp size={16} className="text-black shrink-0" />
								Conversation limit adjusts to Free monthly allowance.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !pb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								No automatic deletion occurs during downgrade.
							</li>
						</ul>
					</div>
				</div>

				<p className="mt-8 text-gray-700 leading-relaxed font-bold">
					Your historical data remains in the system unless manually deleted.
				</p>
			</motion.section>

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-1 shrink-0" size={20} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes</h2>
					</div>
					<ul className="space-y-1 bg-white/50 rounded-xl border border-amber-200 overflow-hidden mb-6 p-2">
						{[
							{
								text: "Refund logic is not defined in the current billing implementation (Witzo Desc).",
								icon: <CreditCard size={16} />,
							},
							{
								text: "Deleting your account requires a dedicated account deletion workflow.",
								icon: <Ban size={16} />,
							},
							{
								text: "GDPR compliance requires operational and legal processes beyond system behavior.",
								icon: <ShieldCheck size={16} />,
							},
						].map((item, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 !pb-0 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium"
							>
								{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
									className: "text-amber-700 shrink-0",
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
						{ title: "Plan Comparison: Free vs Basic vs Enterprise", slug: "plan-comparison" },
						{ title: "Upgrading Your Plan", slug: "upgrade-plan" },
						{ title: "How Conversation Limits Work", slug: "usage-limits" },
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

export default ManageSubscription;
