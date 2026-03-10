"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, AlertCircle, EyeOff, KeyRound, Globe, ShieldX, CloudOff, Zap, CheckCircle2 } from "lucide-react";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const issues = [
	{
		title: "Issue: Widget Not Showing",
		cause: "Script not added correctly or cached version loading.",
		icon: <EyeOff size={18} />,
		steps: ["Confirm script is before </body>.", "Clear cache and CDN.", "Hard refresh browser."],
	},
	{
		title: "Issue: Invalid Widget Key",
		cause: "Incorrect or revoked widget key.",
		icon: <KeyRound size={18} />,
		steps: ["Go to Dashboard → Widget Customization.", "Copy the correct widget key.", "Replace in your embed script."],
	},
	{
		title: "Issue: Domain Allowlist Problem",
		cause: "Your domain is not approved in widget configuration.",
		icon: <Globe size={18} />,
		steps: ["Verify allowed domain matches exact site domain.", "Check www vs non-www mismatch."],
	},
	{
		title: "Issue: CSP Blocking Script",
		cause: "Content Security Policy blocks external script loading.",
		icon: <ShieldX size={18} />,
		steps: ["Update CSP headers to allow Witzo script domain.", "Check browser console for CSP errors."],
	},
	{
		title: "Issue: CDN Caching Old Script",
		cause: "CDN serving outdated cached version.",
		icon: <CloudOff size={18} />,
		steps: ["Purge CDN cache fully.", "Test in incognito mode."],
	},
	{
		title: "Issue: JavaScript Conflicts",
		cause: "Another script throws runtime error.",
		icon: <Zap size={18} />,
		steps: ["Open DevTools → Console.", "Fix conflicting script errors first."],
	},
];

const TroubleShooting = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Troubleshooting Installation Issues</h1>
				<p className="text-gray-600 text-lg">
					Most installation issues are caused by incorrect widget key, caching, or script blocking.
				</p>
			</motion.div>

			{/* Issues */}
			{issues.map((issue, idx) => (
				<motion.section key={idx} {...fadeInUp} className="section-space">
					<div className="border border-gray-200/90 rounded-lg overflow-hidden">
						{/* Issue Header */}
						<div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200/90">
							{React.cloneElement(issue.icon as React.ReactElement<{ className?: string }>, {
								className: "text-gray-700 shrink-0",
							})}
							<h2 className="font-bold text-black !mb-0">{issue.title}</h2>
						</div>

						<Table>
							<TableBody>
								{/* Cause row */}
								<TableRow className="hover:bg-gray-50/50 transition-colors">
									<TableCell className="w-[90px]">
										<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Cause</span>
									</TableCell>
									<TableCell className="text-gray-700 font-medium">{issue.cause}</TableCell>
								</TableRow>

								{/* Solution label row */}
								<TableRow className="bg-gray-50/40">
									<TableCell className="w-[90px]">
										<span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Solution</span>
									</TableCell>
									<TableCell className="text-gray-700 font-medium py-0" />
								</TableRow>

								{/* Solution steps */}
								{issue.steps.map((step, i) => (
									<TableRow key={i} className="hover:bg-gray-50/50 transition-colors">
										<TableCell className="w-[90px]">
											<div className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-black text-[10px] font-bold mx-auto">
												{i + 1}
											</div>
										</TableCell>
										<TableCell className="text-gray-700 font-medium">
											<div className="flex items-center gap-2">
												<CheckCircle2 size={14} className="text-gray-500 shrink-0" />
												{step}
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</motion.section>
			))}

			{/* Support note */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-6 p-5 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3">
						<AlertCircle className="text-amber-700 mt-0.5 shrink-0" size={18} />
						<p className="text-gray-700 font-medium !mb-0">
							If none of the above resolves the issue, contact support and include your widget key and affected domain.
						</p>
					</div>
				</div>
			</motion.section>
		</div>
	);
};

export default TroubleShooting;
