"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Lightbulb,
	Layout,
	Type,
	Eraser,
	ShieldAlert,
	CheckCircle2,
	Target,
	ArrowRight,
	DollarSign,
	ShieldCheck,
	Code2,
	AlertCircle,
	XCircle,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const ImproveAnswers = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">Improving Answer Accuracy</h1>
				<p className="text-gray-600 text-lg mt-4 font-medium !mb-0">
					Clean, structured content improves the quality and reliability of AI responses.
				</p>
			</motion.div>

			{/* Why clean content matters */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<Lightbulb size={22} className="text-black" />
					Why clean content matters
				</h2>
				<div className="space-y-4">
					<div className="flex gap-4 items-start">
						<div className="w-2 h-2 rounded-full bg-black mt-2.5 shrink-0" />
						<p className="text-gray-700 text-lg leading-relaxed !mb-0">AI answers are generated from indexed chunks.</p>
					</div>
					<div className="flex gap-4 items-start">
						<div className="w-2 h-2 rounded-full bg-black mt-2.5 shrink-0" />
						<p className="text-gray-700 text-lg leading-relaxed !mb-0">
							If your content is cluttered, duplicated, or unclear, responses degrade.
						</p>
					</div>
				</div>
			</motion.section>

			{/* How chunking affects answers */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">How chunking affects answers</h2>
				<div className="space-y-6">
					<div className="flex gap-4 items-start">
						<Layout size={22} className="text-black shrink-0 mt-1" />
						<p className="text-gray-700 text-lg leading-relaxed !mb-0">Witzo breaks content into smaller sections.</p>
					</div>
					<div className="flex gap-4 items-start">
						<Type size={22} className="text-black shrink-0 mt-1" />
						<p className="text-gray-700 text-lg leading-relaxed !mb-0 font-medium">
							Clear headings and short paragraphs help the AI retrieve relevant chunks accurately.
						</p>
					</div>
					<div className="flex gap-4 items-start bg-gray-50 p-4 border-l-4 border-black rounded-r-lg">
						<AlertCircle size={20} className="text-black shrink-0 mt-0.5" />
						<p className="text-black font-bold !mb-0 italic">Poor formatting reduces retrieval precision.</p>
					</div>
				</div>
			</motion.section>

			{/* Removing noise */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Removing noise</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium">Avoid:</p>
				<div className="grid md:grid-cols-2 gap-4 mb-8">
					{["Repeated disclaimers", "Excessive legal text", "Keyword stuffing", "Hidden or irrelevant text"].map(
						(item, i) => (
							<div
								key={i}
								className="flex gap-4 items-center p-4 border border-gray-200/90 rounded-xl bg-white hover:bg-gray-50 transition-colors"
							>
								<XCircle size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">{item}</p>
							</div>
						),
					)}
				</div>
				<div className=" p-5 flex items-center gap-4 border-l-4 bg-gray-50 border-gray-800">
					<Eraser size={22} className="shrink-0" />
					<p className="font-bold !mb-0 uppercase tracking-widest text-sm">Noise reduces answer relevance.</p>
				</div>
			</motion.section>

			{/* Best practices for structured content */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Best practices for structured content</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium">Use:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden mb-8">
					<Table>
						<TableBody>
							{[
								{ text: "H1, H2, H3 headings", icon: <Type size={18} /> },
								{ text: "Bullet points", icon: <Layout size={18} /> },
								{ text: "Clear section separation", icon: <CheckCircle2 size={18} /> },
								{ text: "Dedicated FAQ sections", icon: <Target size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px] px-6 py-4">
										<div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-black border border-gray-200">
											{React.cloneElement(item.icon as React.ReactElement<{ size?: number }>, { size: 16 })}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-bold px-6 py-4 text-lg">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
				<div className="p-5 bg-gray-50 border-l-4 border-black rounded-r-lg">
					<p className="text-black font-bold !mb-0 text-lg italic">Structured content improves retrieval.</p>
				</div>
			</motion.section>

			{/* Handling pricing, policies, dynamic content */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-8">Handling pricing, policies, dynamic content</h2>
				<div className="space-y-12 mt-6">
					{/* Pricing */}
					<div className="space-y-4">
						<div className="flex items-center gap-3 mb-2">
							<DollarSign size={20} className="text-black" />
							<h3 className="text-lg font-bold text-black !mb-0">For pricing:</h3>
						</div>
						<div className="grid md:grid-cols-2 gap-4">
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Keep one authoritative source</p>
							</div>
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Avoid conflicting price references</p>
							</div>
						</div>
					</div>

					{/* Policies */}
					<div className="space-y-4">
						<div className="flex items-center gap-3 mb-2">
							<ShieldCheck size={20} className="text-black" />
							<h3 className="text-lg font-bold text-black !mb-0">For policies:</h3>
						</div>
						<div className="grid md:grid-cols-2 gap-4">
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Keep content concise</p>
							</div>
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Remove duplicate legal copies</p>
							</div>
						</div>
					</div>

					{/* Dynamic Pages */}
					<div className="space-y-4">
						<div className="flex items-center gap-3 mb-2">
							<Code2 size={20} className="text-black" />
							<h3 className="text-lg font-bold text-black !mb-0">For dynamic pages:</h3>
						</div>
						<div className="grid md:grid-cols-2 gap-4">
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Ensure visible HTML text exists</p>
							</div>
							<div className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-200/90">
								<ArrowRight size={18} className="text-black shrink-0" />
								<p className="text-gray-700 font-medium !mb-0">Avoid JavaScript-only rendering</p>
							</div>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="border-t border-gray-200 pt-12">
					<div className="flex items-start gap-4 p-6 bg-amber-50 border-l-4 border-amber-600 rounded-r-xl">
						<AlertCircle className="text-amber-600 mt-1 shrink-0" size={24} />
						<div className="space-y-2">
							<h2 className="text-xl font-bold mb-0 text-black">Important Notes or Limitations</h2>
							<p className="text-gray-700 text-lg leading-relaxed !mb-0">
								Witzo does not automatically detect outdated pricing. You must retrain after changes.
							</p>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200 pt-12">
				<h3 className="text-lg font-bold text-black">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Add Your Website for Training", slug: "add-website" },
						{ title: "Review and Manage Scraped Pages", slug: "manage-pages" },
						{ title: "Retraining and Updating Knowledge", slug: "retraining" },
					].map((article, i) => (
						<a
							key={i}
							href={`/help/${article.slug}`}
							className="p-5 border border-gray-200/90 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group min-h-30 flex flex-col justify-between hover:shadow-gray-200/50"
						>
							<h4 className="text-sm text-gray-900 group-hover:text-black font-bold transition-colors">
								{article.title}
							</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-auto group-hover:text-black transition-colors">
								View Guide <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
							</div>
						</a>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default ImproveAnswers;
