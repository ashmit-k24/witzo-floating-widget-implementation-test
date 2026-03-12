"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ArrowRight,
	RefreshCcw,
	CalendarDays,
	BarChart2,
	AlertCircle,
	CheckCircle2,
	Gauge,
	Infinity,
} from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const UsageLimits = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Understanding Monthly Limits and Reset</h1>
				<p className="text-gray-600 text-lg">
					Your conversation limit resets automatically each month based on your plan reset date.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					Witzo tracks usage monthly. The reset follows the{" "}
					<span className="font-mono text-sm bg-gray-100 px-1.5 py-0.5 rounded text-black">plan_reset_date</span> logic
					stored in your subscription.
				</p>
			</motion.section>

			{/* Reset Logic */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
					<RefreshCcw size={20} className="text-gray-700" />
					Reset Logic
				</h2>
				<p className="text-gray-700 mb-4">Each account has a reset date tied to its subscription cycle.</p>
				<p className="text-gray-700 mb-4">When the reset date arrives:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{["Used conversations are reset to zero", "Your full monthly limit becomes available again"].map(
								(item, i) => (
									<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
										<TableCell className="text-gray-700 font-medium">
											<div className="flex items-center gap-3">
												<CheckCircle2 size={15} className="text-gray-600 shrink-0" />
												{item}
											</div>
										</TableCell>
									</TableRow>
								),
							)}
						</TableBody>
					</Table>
				</div>
				<p className="mt-6 text-gray-700 leading-relaxed">The reset is automatic. No manual action is required.</p>
			</motion.section>

			{/* Plan Reset Date */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
					<CalendarDays size={20} className="text-gray-700" />
					Plan Reset Date
				</h2>
				<p className="text-gray-700 mb-6">Your reset date depends on when your plan was activated.</p>

				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<div className="px-4 py-2 bg-gray-50 border-b border-gray-200/90">
						<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Example</span>
					</div>
					<Table>
						<TableBody>
							{["You upgrade on March 10", "Your limit resets on April 10", "Then every month on the 10th"].map(
								(item, i) => (
									<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
										<TableCell className="w-[50px]">
											<div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
												{i + 1}
											</div>
										</TableCell>
										<TableCell className="text-gray-700 font-medium">{item}</TableCell>
									</TableRow>
								),
							)}
						</TableBody>
					</Table>
				</div>
				<p className="mt-6 text-gray-700 leading-relaxed">The reset is rolling, not calendar-based.</p>
			</motion.section>

			{/* Dashboard Usage Tracking */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
					<BarChart2 size={20} className="text-gray-700" />
					Dashboard Usage Tracking
				</h2>
				<p className="text-gray-700 mb-2">You can monitor usage inside:</p>
				<p className="text-gray-700 font-medium mb-6">
					Go to <span className="font-bold text-black">Dashboard → Analytics</span>
				</p>
				<p className="text-gray-700 mb-4">You will see:</p>
				<Table>
					<TableBody>
						{[
							{ text: "Used conversations", icon: <Gauge size={15} /> },
							{ text: "Remaining conversations", icon: <ArrowRight size={15} /> },
							{ text: "Total monthly limit", icon: <Infinity size={15} /> },
						].map((item, i) => (
							<TableRow key={i} className="hover:bg-gray-50/50 transition-colors border-none">
								<TableCell className="text-gray-700 font-medium">
									<div className="flex items-center gap-3">
										{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
											className: "text-gray-700 shrink-0",
										})}
										{item.text}
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
				<div className="mt-6 space-y-3">
					<p className="text-gray-700 leading-relaxed">The dashboard reflects real-time usage tracking.</p>
					<p className="text-gray-700 leading-relaxed">
						If you are close to your limit, you will see reduced remaining count before blocking occurs.
					</p>
				</div>
			</motion.section>

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-6 p-5 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-5">
						<AlertCircle className="text-amber-700 mt-0.5 shrink-0" size={18} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes</h2>
					</div>
					<div>
						<Table>
							<TableBody>
								{[
									"Upgrading your plan changes your monthly limit immediately.",
									"Plan downgrade behavior depends on your billing state and subscription logic.",
								].map((note, i) => (
									<TableRow key={i} className="hover:bg-amber-50/50 border-white transition-colors">
										<TableCell className="w-[50px] !pr-0">
											<ArrowRight size={16} className="text-gray-700 shrink-0" />
										</TableCell>
										<TableCell className="text-gray-700 font-medium">{note}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "What Counts as a Conversation?", slug: "what-is-conversation" },
						{ title: "What Happens When You Reach Your Limit?", slug: "limit-reached" },
						{ title: "Free vs Basic vs Enterprise Plan Limits", slug: "plan-comparison" },
					].map((article, i) => (
						<div
							key={i}
							className="p-4 border border-gray-200/90 rounded-lg hover:shadow-sm transition-shadow cursor-pointer group min-h-30"
						>
							<Link href={`/help/${article.slug}`}>
								<h4 className="text-sm text-gray-900 mb-3 group-hover:text-black font-medium">{article.title}</h4>
								<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
									View Guide <ArrowRight size={12} />
								</div>
							</Link>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default UsageLimits;
