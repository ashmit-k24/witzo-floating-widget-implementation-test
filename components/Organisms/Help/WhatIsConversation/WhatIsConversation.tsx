"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ArrowRight,
	MessageSquare,
	ShieldCheck,
	Zap,
	RefreshCcw,
	FileInput,
	AlertCircle,
	CheckCircle2,
	XCircle,
} from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const WhatIsConversation = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">What Counts as a Conversation?</h1>
				<p className="text-gray-600 text-lg">
					A conversation is counted when a visitor message passes the usage check and enters the AI response pipeline.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					Witzo uses atomic usage tracking. This prevents overuse and ensures accurate conversation limit enforcement.
				</p>
			</motion.section>

			{/* What Triggers a Conversation Count */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">What Triggers a Conversation Count</h2>
				<p className="text-gray-700 mb-4">A conversation is counted when:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "A visitor sends a message through the widget", icon: <MessageSquare size={16} /> },
								{ text: "The request passes the atomic usage check", icon: <ShieldCheck size={16} /> },
								{ text: "The AI response process begins", icon: <Zap size={16} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
											className: "text-gray-700 shrink-0",
										})}
									</TableCell>
									<TableCell className="text-gray-700 font-medium">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="mt-6 space-y-3">
					<p className="text-gray-700 leading-relaxed">Usage is deducted at the request level, not at session start.</p>
					<p className="text-gray-700 leading-relaxed">
						Witzo performs a check-and-track operation before generating the AI response. If the request is valid and
						within limit, the usage counter increases immediately.
					</p>
					<p className="text-gray-700 leading-relaxed">
						This prevents race conditions where multiple simultaneous chats could exceed the plan limit.
					</p>
				</div>
			</motion.section>

			{/* When Usage Is Deducted */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">When Usage Is Deducted</h2>
				<p className="text-gray-700 mb-4">Usage is deducted:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								"When the visitor sends a message",
								"After the system validates widget key and domain",
								"Before the AI response is generated",
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
											{i + 1}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-medium">{item}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="mt-6 space-y-3">
					<p className="text-gray-700 leading-relaxed">
						If the request fails before the usage check (invalid widget key, blocked domain, inactive widget), it does
						not count.
					</p>
					<p className="text-gray-700 leading-relaxed">
						If the conversation limit is already reached, the request is blocked and no new usage is deducted.
					</p>
				</div>
			</motion.section>

			{/* Edge Cases */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Edge Cases</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{
									label: "Multiple Messages in One Session",
									desc: "Each visitor message that triggers AI processing counts toward usage.",
									icon: <MessageSquare size={16} />,
									counted: true,
								},
								{
									label: "Page Refresh",
									desc: "Refreshing the page does not count as a conversation unless a new message is sent.",
									icon: <RefreshCcw size={16} />,
									counted: false,
								},
								{
									label: "Fallback Lead Form Submission",
									desc: "Submitting the fallback lead form does not count as a conversation.",
									icon: <FileInput size={16} />,
									counted: false,
								},
								{
									label: "Failed AI Response After Deduction",
									desc: "If the request passes the atomic check, usage is counted even if the response fails later.",
									icon: <AlertCircle size={16} />,
									counted: true,
								},
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors align-top">
									<TableCell className="py-4">
										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="font-bold text-black text-xl !mb-2 inline-flex">
													<span className="mr-2 relative top-1">
														{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
															className: "text-gray-700 shrink-0",
														})}
													</span>

													{item.label}
												</p>
												<p className="text-gray-600 text-sm !mb-0">{item.desc}</p>
											</div>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<p className="mt-6 text-gray-700 leading-relaxed">This ensures strict and consistent usage accounting.</p>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Understanding Monthly Limits and Reset", slug: "usage-limits" },
						{ title: "What Happens When You Reach Your Limit?", slug: "limit-reached" },
						{ title: "Managing Usage Efficiently", slug: "manage-usage" },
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

export default WhatIsConversation;
