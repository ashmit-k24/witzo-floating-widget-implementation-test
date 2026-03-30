"use client";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";
import {
	AlertCircle,
	ArrowRight,
	ArrowUpCircle,
	BellOff,
	Database,
	FileText,
	ShieldOff,
	UserRound,
	Zap,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const LimitReached = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">What Happens When You Reach Your Limit?</h1>
				<p className="text-gray-600 text-lg">
					When your limit is reached, new chat requests are blocked until your reset date or plan upgrade.
				</p>
			</motion.div>

			{/* Chat Blocking Behavior */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Chat Blocking Behavior</h2>
				<p className="text-gray-700 mb-4">Once you hit your monthly conversation limit:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "The widget blocks new AI responses", icon: <ShieldOff size={15} /> },
								{ text: "Visitors receive a limit notification", icon: <BellOff size={15} /> },
								{ text: "Usage metadata is returned in the response", icon: <FileText size={15} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="text-gray-700 font-medium">
										<div className="flex items-center gap-4">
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
				</div>
				<div className="mt-6 space-y-3">
					<p className="text-gray-700 leading-relaxed">No additional conversations are processed.</p>
					<p className="text-gray-700 leading-relaxed">
						Existing past chat history remains visible based on your plan&apos;s chat history window.
					</p>
				</div>
			</motion.section>

			{/* Fallback Lead Form */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Fallback Lead Form</h2>
				<p className="text-gray-700 mb-4">If your plan includes fallback lead form:</p>
				<div className="mb-4 px-4 py-2 bg-gray-50 border border-gray-200/90 rounded-lg inline-flex items-center gap-2">
					<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
					<span className="text-sm text-black font-medium">Available on Basic, Standard and Enterprise only.</span>
				</div>
				<p className="text-gray-700 mb-4">When enabled:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Visitor reaches the limit", icon: <ShieldOff size={15} /> },
								{ text: "The widget displays the fallback lead form", icon: <FileText size={15} /> },
								{ text: "Visitor submits contact details", icon: <UserRound size={15} /> },
								{ text: "Lead is stored in Leads", icon: <Database size={15} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
											{i + 1}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-medium">
										<div className="flex items-center gap-4">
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
				</div>
				<div className="mt-6 space-y-3">
					<p className="text-gray-700 leading-relaxed">
						This allows you to capture intent even after usage is exhausted.
					</p>
					<p className="text-gray-700 leading-relaxed">Free plan does not include fallback lead form.</p>
				</div>
			</motion.section>

			{/* Upgrade Options */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
					<ArrowUpCircle size={20} className="text-gray-700" />
					Upgrade Options
				</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "To restore chat functionality immediately, upgrade your plan.", icon: <Zap size={15} /> },
								{ text: "Upgrading increases your conversation limit.", icon: <ArrowUpCircle size={15} /> },
								{ text: "The new limit applies to your current billing cycle.", icon: <FileText size={15} /> },
								{
									text: "If upgrade flow is partially configured in your account, contact support for manual adjustment.",
									icon: <AlertCircle size={15} />,
								},
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="text-gray-700 font-medium">
										<div className="flex items-center gap-4">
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
									"Hitting the conversation limit does not delete existing conversations.",
									"Leads and Analytics remain accessible.",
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
						{ title: "Understanding Monthly Limits and Reset", slug: "usage-limits" },
						{ title: "Managing Usage Efficiently", slug: "manage-usage" },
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

export default LimitReached;
