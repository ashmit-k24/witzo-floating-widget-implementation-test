"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	Code2,
	MousePointer2,
	ArrowRight,
	CheckCircle2,
	Layout,
	Shield,
	Terminal,
	Globe,
	MonitorCheck,
	MessageSquare,
	Palette,
	AlertCircle,
	FileCode2,
	ScrollText,
	Save,
} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const Shopify = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Install Witzo on Shopify</h1>
				<p className="text-gray-600 text-lg">
					Add the embed script inside theme.liquid before the closing &lt;/body&gt; tag and verify deployment.
				</p>
			</motion.div>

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
								{ step: "2", text: "Log in to Shopify Admin.", icon: <Shield size={18} /> },
								{ step: "3", text: "Go to Online Store → Themes.", icon: <Palette size={18} /> },
								{ step: "4", text: 'Click "Edit code" on your active theme.', icon: <MousePointer2 size={18} /> },
								{ step: "5", text: "Open theme.liquid.", icon: <FileCode2 size={18} /> },
								{ step: "6", text: "Scroll to the bottom of the file.", icon: <ScrollText size={18} /> },
								{ step: "7", text: "Paste the script just before </body>.", icon: <Code2 size={18} /> },
								{ step: "8", text: "Click Save.", icon: <Save size={18} /> },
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
							Shopify theme.liquid with Witzo script added before closing body tag
						</span>
					</div>
					<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
						UI REFERENCE: SHOPIFY THEME.LIQUID FILE
					</p>
				</div>
			</motion.section>

			{/* Verifying Deployment */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-6 flex items-center gap-3">
					<MonitorCheck size={20} className="text-gray-700" />
					Verifying Deployment
				</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Visit your live store.", icon: <Globe size={16} /> },
								{ text: "Confirm widget appears.", icon: <CheckCircle2 size={16} /> },
								{ text: "Open browser console and check for errors.", icon: <Terminal size={16} /> },
								{ text: "Send a test message.", icon: <MessageSquare size={16} /> },
								{ text: "Verify response in Dashboard → Conversations.", icon: <Layout size={16} /> },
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

			{/* Important Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-3 shrink-0" size={20} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes</h2>
					</div>
					<div>
						<Table>
							<TableBody>
								{[
									"Script must be added to the active theme.",
									"If you change themes, repeat installation.",
									"Clear Shopify theme cache by refreshing or previewing again.",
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
						{ title: "Where to Paste the Embed Script", slug: "embed-script" },
						{ title: "Troubleshooting Installation Issues", slug: "troubleshooting" },
						{ title: "Understanding Conversation Limits", slug: "conversation-limits" },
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

export default Shopify;
