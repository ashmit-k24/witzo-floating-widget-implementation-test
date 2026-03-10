"use client";

import React from "react";
import { motion } from "framer-motion";
import { Crown, Eraser, Scan, Scale, CheckSquare, XCircle, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const WhiteLabel = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">White-Label and Branding Options (Enterprise)</h1>
				<p className="text-gray-600 text-lg mt-4 font-medium !mb-0">Enterprise plan supports full branding control.</p>
			</motion.div>

			{/* Plan Restriction */}
			<motion.section {...fadeInUp} className="mb-12">
				<div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex items-center gap-4">
					<Crown size={24} className="text-black shrink-0" />
					<p className="text-lg font-bold text-black !mb-0">
						Plan Restriction: <span className="font-medium text-gray-700">Available on Enterprise only.</span>
					</p>
				</div>
			</motion.section>

			{/* Removing Witzo Branding */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">
					<Eraser size={22} className="text-black" />
					Removing Witzo Branding
				</h2>
				<div className="space-y-4">
					<p className="text-gray-700 text-lg leading-relaxed">
						Enterprise users can remove Witzo branding from the widget interface. This removes platform references from
						visible UI elements.
					</p>
					<div className="p-4 bg-gray-50 border-l-4 border-black rounded-r-lg">
						<p className="text-gray-700 font-bold !mb-0 italic leading-relaxed">
							White-label controls are capability-based and tied to your subscription.
						</p>
					</div>
				</div>
			</motion.section>

			{/* Branding Scope */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-8 flex items-center gap-2">
					<Scan size={22} className="text-black" />
					Branding Scope
				</h2>

				<div className="grid md:grid-cols-2 gap-8">
					{/* Covers */}
					<div className="space-y-4">
						<div className="flex items-center gap-2 mb-2 px-2">
							<CheckSquare size={18} className="text-emerald-600" />
							<h3 className="text-lg font-bold text-black">White-label covers:</h3>
						</div>
						<div className="border border-gray-200/90 rounded-xl overflow-hidden">
							<Table>
								<TableBody>
									{[
										"Removal of Witzo branding from widget UI",
										"Custom assistant name",
										"Custom logo",
										"Brand color control",
									].map((item, i) => (
										<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
											<TableCell className="w-[50px] px-6 py-4">
												<div className="w-1.5 h-1.5 rounded-full bg-black" />
											</TableCell>
											<TableCell className="text-gray-700 font-medium px-4 py-4 !mb-0">{item}</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</div>

					{/* Does not modify */}
					<div className="space-y-4">
						<div className="flex items-center gap-2 mb-2 px-2">
							<XCircle size={18} className="text-rose-600" />
							<h3 className="text-lg font-bold text-black">It does not automatically modify:</h3>
						</div>
						<div className="border border-gray-200/90 rounded-xl overflow-hidden">
							<Table>
								<TableBody>
									{["Backend system references", "Legal documentation", "Hosting infrastructure"].map((item, i) => (
										<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
											<TableCell className="w-[50px] px-6 py-4">
												<div className="w-1.5 h-1.5 rounded-full bg-black shadow-sm" />
											</TableCell>
											<TableCell className="text-gray-700 font-medium px-4 py-4 !mb-0">{item}</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</div>
				</div>
			</motion.section>

			{/* Legal Considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-8 flex items-center gap-2">
					<Scale size={22} className="text-black" />
					Legal Considerations
				</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium px-2">When using white-label:</p>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-8">
					<Table>
						<TableBody>
							{[
								"You are responsible for your own privacy policy.",
								"You must disclose AI interaction where legally required.",
								"Data processing responsibilities remain governed by your service terms.",
								"White-label changes the interface, not the underlying data processing model.",
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="text-gray-700 font-medium px-6 py-5 text-[16px] inline-flex items-center gap-2 !mb-0 border-l border-gray-100">
										<ShieldCheck size={20} className="text-black mx-auto" />
										{item}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200 pt-12 mt-12">
				<h3 className="text-lg font-bold text-black">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Customize Your Chat Widget", slug: "customize-widget" },
						{ title: "Enterprise Features", slug: "enterprise" },
						{ title: "Compliance and Security", slug: "compliance" },
					].map((article, i) => (
						<a
							key={i}
							href={`/help/${article.slug}`}
							className="p-5 border border-gray-200/90 rounded-xl hover:bg-gray-50 transition-all cursor-pointer group min-h-30 flex flex-col justify-between hover:shadow-gray-200/50 shadow-sm shadow-transparent"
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

export default WhiteLabel;
