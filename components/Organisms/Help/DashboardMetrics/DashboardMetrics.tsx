"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Layout,
	ArrowRight,
	Search,
	BarChart2,
	CheckCircle2,
	RefreshCcw,
	AlertCircle,
	LineChart,
	PieChart,
	ShieldAlert,
	TrendingUp,
	MessageSquare,
	Zap,
	Clock,
	Activity,
} from "lucide-react";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const DashboardMetrics = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Understanding Analytics Dashboard</h1>
				<p className="text-gray-600 text-lg">Monitor usage, engagement, and limit status from one place.</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">
						The Analytics dashboard gives you visibility into conversation activity, usage trends, and plan limits.
					</p>
					<p className="text-gray-700 font-medium">
						Go to <span className="font-bold text-black">Dashboard &rarr; Analytics</span>
					</p>

					<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
						<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4 shadow-sm">
							<span className="text-sm font-medium italic px-6 text-center">
								Analytics dashboard overview showing total conversations, usage bar, and limit indicator. (Screenshot:
								Analytics dashboard showing conversation count and usage bar)
							</span>
						</div>
						<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
							UI REFERENCE: ANALYTICS DASHBOARD
						</p>
					</div>
				</div>
			</motion.section>

			{/* Conversation Metrics */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Conversation Metrics</h2>
				<p className="text-gray-700 font-medium mb-4">You can view:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Total conversations", icon: <MessageSquare size={16} /> },
						{ text: "Monthly usage count", icon: <TrendingUp size={16} /> },
						{ text: "Remaining conversations", icon: <BarChart2 size={16} /> },
						{ text: "Historical activity", icon: <LineChart size={16} /> },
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
				<p className="text-gray-700 leading-relaxed">
					A conversation is counted when usage validation passes and the chat request is processed.
				</p>
			</motion.section>

			{/* Usage Indicators */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Usage Indicators</h2>
				<p className="text-gray-700 font-medium mb-4">The dashboard shows:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Used vs remaining conversations", icon: <PieChart size={16} /> },
						{ text: "Monthly reset cycle", icon: <RefreshCcw size={16} /> },
						{ text: "Plan type", icon: <Zap size={16} /> },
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
				<p className="text-gray-700 leading-relaxed">Usage resets monthly using the internal plan reset logic.</p>
			</motion.section>

			{/* Engagement Signals */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Engagement Signals</h2>
				<p className="text-gray-700 font-medium mb-4">Analytics may reflect:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Conversation volume", icon: <Activity size={16} /> },
						{ text: "Lead capture activity", icon: <Search size={16} /> },
						{ text: "Rating signals (if enabled)", icon: <CheckCircle2 size={16} /> },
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
				<p className="text-gray-700 leading-relaxed">These signals help measure interaction quality.</p>
			</motion.section>

			{/* Approaching-Limit Alerts */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Approaching-Limit Alerts</h2>
				<p className="text-gray-700 font-medium mb-4">When you approach your conversation limit:</p>
				<ul className="space-y-1 mb-8">
					{[
						{ text: "Warning indicators appear in dashboard", icon: <AlertCircle size={16} /> },
						{ text: "Chat requests may be blocked at limit", icon: <ShieldAlert size={16} /> },
						{ text: "Reset date is displayed", icon: <Clock size={16} /> },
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
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">If the limit is reached:</p>
					<ul className="space-y-1">
						<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
							<ShieldAlert size={16} className="text-gray-700 shrink-0" />
							Chat responses stop
						</li>
						<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium">
							<RefreshCcw size={16} className="text-gray-700 shrink-0" />
							Fallback lead form may activate (if enabled)
						</li>
					</ul>
					<div className="mx-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-200/90 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
						<span className="text-sm text-black font-medium">
							Fallback lead form is available on Basic and Enterprise only.
						</span>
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
							"Real-time granular filtering is limited",
							"Advanced export reporting is not currently available",
							"Usage resets monthly, not daily",
						].map((note, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium border-none"
							>
								<ArrowRight size={16} className="text-gray-700 shrink-0" />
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
						{ title: "What Is Counted as a Conversation", slug: "what-is-conversation" },
						{ title: "Viewing and Managing Leads", slug: "view-leads" },
						{ title: "Understanding Plans and Limits", slug: "usage-limits" },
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

export default DashboardMetrics;
