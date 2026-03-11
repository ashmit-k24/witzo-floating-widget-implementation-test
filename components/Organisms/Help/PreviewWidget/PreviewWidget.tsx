"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Search,
	Smartphone,
	CheckSquare,
	Zap,
	Layout,
	User,
	ImageIcon,
	MessageSquare,
	ArrowRight,
	HelpCircle,
	AlertCircle,
	ShieldCheck,
	CheckCircle2,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const PreviewWidget = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200 md:pb-6 mb-8">
				<h1 className="section-title-h1">Preview and Test Before Going Live</h1>
				<p className="text-gray-600 text-lg mt-4 font-medium !mb-0">
					Validate appearance and behavior before installing on your production site.
				</p>
			</motion.div>

			{/* Dashboard Preview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">Dashboard Preview</h2>
				<p className="text-gray-700 text-lg mb-6">The Widget Customization panel includes a built-in preview area.</p>
				<p className="text-gray-700 font-bold mb-4">Use it to verify:</p>

				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-8">
					<Table>
						<TableBody>
							{[
								{ text: "Colors", icon: <Layout size={18} /> },
								{ text: "Assistant name", icon: <User size={18} /> },
								{ text: "Logo display", icon: <ImageIcon size={18} /> },
								{ text: "Welcome message", icon: <MessageSquare size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px] px-6 py-4">
										<div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-black border border-gray-200">
											{React.cloneElement(item.icon as React.ReactElement<{ size?: number }>, { size: 16 })}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-bold px-6 py-4 text-lg !mb-0">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>

				<div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-4">
					<HelpCircle size={20} className="text-blue-600 shrink-0 mt-1" />
					<p className="text-sm text-blue-700 !mb-0">
						<span className="font-bold block mb-1">SCREENSHOT SUGGESTION:</span>
						Full Widget Customization page with preview pane visible.
						<span className="block mt-2 text-blue-500 font-medium text-xs uppercase tracking-wider">
							(Alt text: &quot;Live preview of chat widget inside dashboard&quot;)
						</span>
					</p>
				</div>
			</motion.section>

			{/* Mobile Testing */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">Mobile Testing</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium">Before going live:</p>
				<div className="border border-gray-200/90 rounded-xl overflow-hidden mb-8">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold px-6 py-4">Step</TableHead>
								<TableHead className="text-black font-bold px-6 py-4">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{ step: "1", text: "Install the embed script on a staging page." },
								{ step: "2", text: "Open the page on a mobile device." },
								{ step: "3", text: "Test tap behavior and screen spacing." },
								{ step: "4", text: "Send a sample message." },
								{ step: "5", text: "Check for layout overlap or scrolling issues." },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black px-6 py-5">{item.step}</TableCell>
									<TableCell className="text-gray-700 font-medium px-6 py-5 !mb-0">{item.text}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Branding Consistency Checks */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">Branding Consistency Checks</h2>
				<p className="text-gray-700 text-lg mb-6 font-medium">Before publishing:</p>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
					{[
						"Match widget color to your brand palette.",
						"Ensure logo resolution is clear.",
						"Confirm assistant tone aligns with your brand voice.",
						"Test on both light and dark site backgrounds.",
					].map((item, i) => (
						<div
							key={i}
							className="flex gap-4 items-center p-5 bg-gray-50 border border-gray-200/90 rounded-xl hover:bg-white transition-all hover:shadow-sm group"
						>
							<CheckCircle2 size={18} className="text-black shrink-0 group-hover:text-emerald-600 transition-colors" />
							<p className="text-gray-700 font-medium text-lg !mb-0">{item}</p>
						</div>
					))}
				</div>
			</motion.section>

			{/* UX Best Practices */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-2">UX Best Practices</h2>
				<div className="space-y-4">
					{[
						"Keep welcome messages under two sentences.",
						"Avoid excessive emojis or long greetings.",
						"Use a human-like assistant name.",
						"Ensure the widget does not block important buttons.",
						"Test across desktop and mobile devices.",
					].map((item, i) => (
						<div
							key={i}
							className="flex gap-4 items-center border-b border-gray-200 pb-4 last:border-0 px-2 transition-colors hover:bg-gray-50/50"
						>
							<div className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
							<p className="text-gray-700 text-lg font-medium !mb-0">{item}</p>
						</div>
					))}
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200 pt-12 mt-12">
				<h3 className="text-lg font-bold text-black">Related Documentation</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "Customize Your Chat Widget", slug: "customize-widget" },
						{ title: "Previewing the Widget", slug: "preview-widget" },
						{ title: "Improving Answer Accuracy", slug: "improve-answers" },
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

export default PreviewWidget;
