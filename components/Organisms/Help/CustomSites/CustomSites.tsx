"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
	ArrowRight,
	Copy,
	Check,
	AlertCircle,
	Code2,
	FileCode2,
	Layout,
	Blocks,
	Globe,
	Shield,
	Repeat2,
	MoveRight,
	Package,
} from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const EMBED_SCRIPT = `<script src="https://your-witzo-script-url.js" data-widget-key="YOUR_WIDGET_KEY"></script>`;

const CustomSites = () => {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		navigator.clipboard.writeText(EMBED_SCRIPT);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Install on Custom HTML or Framework Sites</h1>
				<p className="text-gray-600 text-lg">Place the embed script before &lt;/body&gt; in your global layout file.</p>
			</motion.div>

			{/* Script Placement */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="text-xl font-bold text-black mb-4">Script Placement</h2>
				<p className="text-gray-700 mb-6">Add the embed script to your main layout file:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Static HTML: Add before </body>", icon: <FileCode2 size={16} /> },
								{ text: "PHP templates: Add in footer include", icon: <Code2 size={16} /> },
								{ text: "Framework layouts: Add in global layout component", icon: <Layout size={16} /> },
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

				{/* Code Example */}
				<div className="mt-6">
					<p className="text-sm font-bold text-black mb-3">Example:</p>
					<div className="relative bg-green-50 border border-green-200/90 rounded-lg p-4 overflow-x-auto">
						<button
							onClick={handleCopy}
							title={copied ? "Copied!" : "Copy to clipboard"}
							className="absolute top-1 right-2.5 flex items-center justify-center w-10 h-10 rounded-md border border-green-600 cursor-pointer bg-white text-gray-500 hover:text-black hover:bg-green-200 transition-colors"
						>
							{copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
						</button>
						<pre className="text-sm text-green-800 font-mono whitespace-pre-wrap break-all pr-8">{EMBED_SCRIPT}</pre>
					</div>
				</div>

				{/* Screenshot placeholder */}
				<div className="mt-8 border-2 border-dashed border-gray-200/90 rounded-xl p-8 bg-gray-50/50 flex flex-col items-center justify-center text-center">
					<div className="w-full h-40 bg-white border border-gray-200/90 rounded-lg flex items-center justify-center text-gray-400 mb-4">
						<span className="text-sm font-medium italic px-6 text-center">
							Custom HTML file showing Witzo embed script before closing body tag
						</span>
					</div>
					<p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
						UI REFERENCE: HTML LAYOUT FILE WITH EMBED SCRIPT
					</p>
				</div>
			</motion.section>

			{/* SPA Considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className=" font-bold text-black mb-4 flex items-center gap-3">
					SPA Considerations (Single Page Applications)
				</h2>
				<p className="text-gray-700 mb-6">If using SPA frameworks:</p>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Ensure script loads once globally.", icon: <Globe size={16} /> },
								{ text: "Do not re-initialize on every route change.", icon: <Repeat2 size={16} /> },
								{ text: "Avoid dynamic injection on page transitions.", icon: <MoveRight size={16} /> },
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

			{/* React / Next.js Notes */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6 flex items-center gap-3">React / Next.js Notes</h2>
				<div className="border border-gray-200/90 rounded-lg overflow-hidden">
					<Table>
						<TableBody>
							{[
								{ text: "Add script in _document.js (Next.js) before </body>.", icon: <FileCode2 size={16} /> },
								{ text: 'Or use <Script> component with strategy="afterInteractive".', icon: <Code2 size={16} /> },
								{ text: "Avoid placing inside individual components.", icon: <Blocks size={16} /> },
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
									"Script must load after page DOM is available.",
									"If using strict Content Security Policy, allow Witzo script domain.",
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
						{ title: "Troubleshooting Installation Issues", slug: "troubleshooting" },
						{ title: "Domain Allowlist Configuration", slug: "domain-allowlist" },
						{ title: "Widget Customization Guide", slug: "customize-widget" },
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

export default CustomSites;
