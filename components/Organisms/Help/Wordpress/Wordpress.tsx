"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Code2,
	MousePointer2,
	ArrowRight,
	CheckCircle2,
	Plug,
	Settings,
	Trash2,
	RefreshCcw,
	AlertCircle,
	Globe,
	Zap,
	Layout,
	Shield,
	MonitorCheck,
	MessageSquare,
	BarChart2,
	CloudOff,
	Terminal,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const Wordpress = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Install Witzo on WordPress</h1>
				<p className="text-gray-600 text-lg">
					Add the embed script to your global footer, clear cache, and verify the widget loads correctly.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Overview</h2>
				<p className="text-gray-700 leading-relaxed">
					Witzo is installed on WordPress by adding your widget script to a global location. This ensures the widget
					loads on all pages. You can add it through your theme files or a header/footer plugin.
				</p>
			</motion.section>

			{/* Steps to Install */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6">Steps to Install</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableHeader className="bg-gray-50">
							<TableRow>
								<TableHead className="w-[80px] text-black font-bold">Step</TableHead>
								<TableHead className="text-black font-bold">Action</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{[
								{
									step: "1",
									text: "Go to Dashboard → Widget Customization → Copy your embed script.",
									icon: <Layout size={18} />,
								},
								{ step: "2", text: "Log in to your WordPress Admin.", icon: <Shield size={18} /> },
								{ step: "3", text: "Go to Appearance → Theme File Editor → footer.php.", icon: <Code2 size={18} /> },
								{ step: "4", text: "Paste the script before the closing </body> tag.", icon: <Terminal size={18} /> },
								{ step: "5", text: "Save the file.", icon: <CheckCircle2 size={18} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="font-bold text-black">{item.step}</TableCell>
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
				</div>

				{/* Screenshot placeholder */}
				<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4">
						<span className="text-sm font-medium italic px-6 text-center">
							WordPress footer.php with Witzo script inserted before closing body tag
						</span>
					</div>
					<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
						UI REFERENCE: WORDPRESS FOOTER.PHP
					</p>
				</div>
			</motion.section>

			{/* Alternative Method */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-2">Alternative Method</h2>
				<p className="text-gray-500 text-sm mb-6">Recommended for Non-Technical Users</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{
									text: 'Install a header/footer plugin such as "WPCode" or "Insert Headers and Footers".',
									icon: <Plug size={16} />,
								},
								{ text: "Go to Settings → Header & Footer.", icon: <Settings size={16} /> },
								{ text: "Paste the script in the Footer Scripts section.", icon: <Code2 size={16} /> },
								{ text: "Save changes.", icon: <CheckCircle2 size={16} /> },
							].map((step, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<div className="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
											{i + 1}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-medium">
										<div className="flex items-center gap-3">
											{React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, {
												className: "text-gray-700 shrink-0",
											})}
											{step.text}
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>

				{/* Screenshot placeholder */}
				<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4">
						<span className="text-sm font-medium italic px-6 text-center">
							Header and Footer plugin showing Witzo script added to footer section
						</span>
					</div>
					<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
						UI REFERENCE: WPCODE PLUGIN FOOTER FIELD
					</p>
				</div>
			</motion.section>

			{/* Clear Cache */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-2 flex items-center gap-3">Clear Cache</h2>
				<p className="text-gray-600 mb-6">If you use caching:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{
									text: "Clear your WordPress cache plugin (e.g., WP Rocket, LiteSpeed, W3 Total Cache).",
									icon: <Trash2 size={16} />,
								},
								{ text: "Clear server cache if hosted on managed hosting.", icon: <CloudOff size={16} /> },
								{ text: "Clear CDN cache (Cloudflare or other provider).", icon: <Globe size={16} /> },
								{ text: "Hard refresh your browser (Ctrl + Shift + R).", icon: <RefreshCcw size={16} /> },
							].map((step, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<div className="w-6 h-6 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold">
											{i + 1}
										</div>
									</TableCell>
									<TableCell className="text-gray-700 font-medium">
										<div className="flex items-center gap-3">
											{React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, {
												className: "text-gray-700 shrink-0",
											})}
											{step.text}
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</motion.section>

			{/* Testing Checklist */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-3">Testing Checklist</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Widget appears on website.", icon: <Globe size={16} /> },
								{ text: "No console errors in browser DevTools.", icon: <Terminal size={16} /> },
								{ text: "You can open and send a test message.", icon: <MessageSquare size={16} /> },
								{ text: "AI responds correctly.", icon: <Zap size={16} /> },
								{ text: "Conversation appears in Dashboard → Conversations.", icon: <Layout size={16} /> },
								{ text: "Usage updates in Dashboard → Analytics.", icon: <BarChart2 size={16} /> },
							].map((item, i) => (
								<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[50px]">
										<CheckCircle2 size={16} className="text-gray-500" />
									</TableCell>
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
				</div>
			</motion.section>

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="border-t  pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-3 shrink-0" size={20} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes</h2>
					</div>
					<div>
						<Table>
							<TableBody>
								{[
									"Always use the correct widget key.",
									"Script must be added globally if you want site-wide coverage.",
									"If using page builders like Elementor, avoid adding the script inside individual pages.",
								].map((note, i) => (
									<TableRow key={i} className="hover:bg-gray-50/50 border-white transition-colors">
										<TableCell className="w-[50px]">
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
			<motion.section {...fadeInUp} className=" border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-4 mt-6">
					{[
						{ title: "How to Copy Your Widget Key", slug: "widget-key" },
						{ title: "How to Clear Cache After Installation", slug: "clear-cache" },
						{ title: "Troubleshooting Installation Issues", slug: "troubleshooting" },
					].map((article, i) => (
						<div
							key={i}
							className="p-4 border border-gray-200/90 rounded-lg hover:shadow-sm transition-shadow cursor-pointer group min-h-30"
						>
							<h4 className="text-sm text-gray-900 mb-3 group-hover:text-black font-medium">{article.title}</h4>
							<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
								View Guide <ArrowRight size={12} />
							</div>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default Wordpress;
