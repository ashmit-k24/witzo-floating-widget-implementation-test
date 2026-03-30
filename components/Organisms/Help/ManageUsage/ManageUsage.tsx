"use client";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { motion } from "framer-motion";
import {
	Activity,
	AlertCircle,
	ArrowRight,
	BarChart2,
	Bot,
	FileText,
	Gauge,
	Search,
	ShieldCheck,
	TrendingUp,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const ManageUsage = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Managing Usage Efficiently</h1>
				<p className="text-gray-600 text-lg">
					You can reduce unnecessary conversations and extend your monthly limit through better setup and monitoring.
				</p>
			</motion.div>

			{/* Reducing Unnecessary Conversations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Reducing Unnecessary Conversations</h2>
				<div className="space-y-3 mb-6">
					<p className="text-gray-700 font-medium">Improve your Data Sources quality.</p>
					<p className="text-gray-700 leading-relaxed">
						Well-structured website pages reduce repeated clarification questions.
					</p>
					<p className="text-gray-700 leading-relaxed">
						Clear navigation and structured FAQ sections reduce back-and-forth exchanges.
					</p>
				</div>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							<TableRow className="hover:bg-gray-50/50 transition-colors">
								<TableCell className="text-gray-700 font-medium">
									<div className="flex items-start gap-4">
										<FileText size={15} className="text-gray-700 shrink-0 mt-0.5" />
										<span>
											Avoid duplicate content uploads. Redundant content can cause repetitive responses that increase
											message volume.
										</span>
									</div>
								</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Improving FAQ Clarity */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Improving FAQ Clarity</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Add structured FAQ pages to your website before scraping.", icon: <Search size={15} /> },
								{ text: "Clear headings improve answer precision.", icon: <FileText size={15} /> },
								{
									text: "When answers are accurate in the first reply, visitors ask fewer follow-up questions.",
									icon: <ShieldCheck size={15} />,
								},
								{ text: "This reduces conversation usage.", icon: <Gauge size={15} /> },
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

			{/* Monitoring Usage Trends */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4 flex items-center gap-3">
					<BarChart2 size={20} className="text-gray-700" />
					Monitoring Usage Trends
				</h2>
				<p className="text-gray-700 font-medium mb-2">
					Go to <span className="font-bold text-black">Dashboard → Analytics</span>
				</p>
				<p className="text-gray-700 mb-4">Review:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden mb-6">
					<Table>
						<TableBody>
							{[
								{ text: "Usage trends", icon: <TrendingUp size={15} /> },
								{ text: "Peak activity periods", icon: <Activity size={15} /> },
								{ text: "Remaining conversations", icon: <Gauge size={15} /> },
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

				<p className="text-gray-700 mb-4">If usage spikes unexpectedly:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden mb-6">
					<Table>
						<TableBody>
							{[
								{ text: "Check traffic sources", icon: <Search size={15} /> },
								{ text: "Verify domain allowlist", icon: <ShieldCheck size={15} /> },
								{ text: "Confirm no misuse or bot traffic", icon: <Bot size={15} /> },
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
				<p className="text-gray-700 leading-relaxed">
					Tracking trends helps you predict when an upgrade may be necessary.
				</p>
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
									"Conversation limit applies per account, not per visitor.",
									"Higher plans include larger limits and additional capabilities such as fallback lead form and auto follow-up email.",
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
						<div className="mt-3 mx-2 px-3 py-2 bg-white rounded-lg border border-amber-200 inline-flex items-center gap-2">
							<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Plan Restriction:</span>
							<span className="text-sm text-black font-medium">
								Auto follow-up email available on Basic, Standard and Enterprise only.
							</span>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "What Counts as a Conversation?", slug: "what-is-conversation" },
						{ title: "Understanding Monthly Limits and Reset", slug: "usage-limits" },
						{ title: "What Happens When You Reach Your Limit?", slug: "limit-reached" },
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

export default ManageUsage;
