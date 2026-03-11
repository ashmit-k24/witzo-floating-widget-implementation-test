"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ArrowUpCircle,
	CheckCircle2,
	CreditCard,
	Database,
	FileText,
	Globe,
	Layout,
	Mail,
	Phone,
	RefreshCcw,
	ShieldCheck,
	TrendingUp,
	Zap,
	ArrowRight,
	AlertCircle,
	Clock,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const UpgradePlan = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Upgrading Your Plan</h1>
				<p className="text-gray-600 text-lg">
					Upgrade your Witzo plan to increase limits and unlock gated features without losing your existing data.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">
						Upgrading your plan increases your usage limits and enables additional capabilities such as fallback lead
						form, auto follow-up email, CRM integration, and white-label depending on the selected plan.
					</p>
					<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
						<span className="text-sm text-blue-900 font-medium">
							Plan and subscription structures exist in the current implementation.
						</span>
					</div>
				</div>
			</motion.section>

			{/* Upgrade Flow */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Upgrade Flow</h2>
				<p className="text-gray-700 font-medium mb-4">Follow these steps to upgrade your plan:</p>
				<ul className="space-y-1 mb-8">
					{[
						"Go to Dashboard → Billing.",
						"Select the plan you want to upgrade to (Basic or Enterprise).",
						"Review included limits and features.",
						"Proceed to payment confirmation.",
						"Complete checkout.",
					].map((step, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							<ArrowRight size={16} className="text-black shrink-0" />
							{step}
						</li>
					))}
				</ul>

				<p className="text-black font-bold mb-4">After successful payment:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Your plan status updates.", icon: <CheckCircle2 size={16} /> },
						{ text: "New limits apply immediately.", icon: <Zap size={16} /> },
						{ text: "Gated features become available based on the selected plan.", icon: <ShieldCheck size={16} /> },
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
				<p className="text-gray-700 leading-relaxed">
					If you were blocked due to limits (pages, documents, leads, or conversations), those restrictions are lifted
					according to the new plan.
				</p>
			</motion.section>

			{/* Billing Changes */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Billing Changes</h2>
				<p className="text-gray-700 mb-4 font-medium">When you upgrade:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Your subscription amount changes based on the selected plan.", icon: <CreditCard size={16} /> },
						{
							text: "The billing cycle continues from your current subscription period unless otherwise defined by your payment provider.",
							icon: <RefreshCcw size={16} />,
						},
						{ text: "Plan capability flags update immediately in the system.", icon: <CheckCircle2 size={16} /> },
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
				<div className="mb-8 mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
					<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
					<span className="text-sm text-blue-900 font-medium">
						Stripe-based subscription fields exist in the current implementation.
					</span>
				</div>

				<p className="text-black font-bold mb-4">If you upgrade mid-cycle:</p>
				<ul className="space-y-1">
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<TrendingUp size={16} className="text-black shrink-0" />
						Proration behavior depends on your configured billing setup.
					</li>
					<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
						<CheckCircle2 size={16} className="text-black shrink-0" />
						The system reflects the active plan immediately after confirmation.
					</li>
				</ul>
			</motion.section>

			{/* What Happens to Your Data? */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">What Happens to Your Data?</h2>
				<p className="text-gray-700 leading-relaxed mb-6">Upgrading does not delete or reset any data.</p>
				<p className="text-black font-bold mb-4">The following remain unchanged:</p>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-8">
					{[
						{ text: "Existing Data Sources", icon: <Database size={16} /> },
						{ text: "Indexed website pages", icon: <Globe size={16} /> },
						{ text: "Uploaded documents", icon: <FileText size={16} /> },
						{ text: "Conversations", icon: <Mail size={16} /> },
						{ text: "Leads", icon: <Phone size={16} /> },
						{ text: "Analytics history", icon: <TrendingUp size={16} /> },
					].map((item, i) => (
						<div
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
								className: "text-black shrink-0",
							})}
							{item.text}
						</div>
					))}
				</div>

				<p className="text-black font-bold mb-4">If you previously hit a storage or usage limit:</p>
				<ul className="space-y-1 mb-8">
					{[
						"You can resume adding new pages or documents.",
						"You can capture additional leads.",
						"Conversation limits increase according to the new plan.",
					].map((item, i) => (
						<li
							key={i}
							className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium"
						>
							<CheckCircle2 size={16} className="text-black shrink-0" />
							{item}
						</li>
					))}
				</ul>
				<p className="text-gray-700 leading-relaxed italic">
					No retraining is required unless you manually modify Data Sources.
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
							{ text: "Feature availability updates instantly after successful upgrade.", icon: <Zap size={16} /> },
							{ text: "Conversation usage reset date does not change during upgrade.", icon: <Clock size={16} /> },
						].map((item, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium"
							>
								{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
									className: "text-amber-700 shrink-0",
								})}
								{item.text}
							</li>
						))}
					</ul>
					<div className="mx-2 px-3 py-2 bg-white rounded-lg border border-amber-200 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
						<span className="text-sm text-black font-medium">
							Add-on conversation purchases are not fully exposed as a self-serve flow in the current dashboard (Witzo
							Desc).
						</span>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "Plan Comparison: Free vs Basic vs Enterprise", slug: "plan-comparison" },
						{ title: "Subscription Management and Cancellation", slug: "manage-subscription" },
						{ title: "Understanding Conversation Limits", slug: "usage-limits" },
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

export default UpgradePlan;
