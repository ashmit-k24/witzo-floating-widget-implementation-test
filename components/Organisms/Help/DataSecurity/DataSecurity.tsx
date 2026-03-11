"use client";

import React from "react";
import { motion } from "framer-motion";
import {
	ShieldCheck,
	ShieldAlert,
	Lock,
	Globe,
	FileSearch,
	Database,
	Shield,
	CheckCircle2,
	AlertCircle,
	ArrowRight,
	Server,
	Key,
	UserCheck,
	Terminal,
	Ban,
	RefreshCcw,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
	initial: { opacity: 0, y: 10 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.4 },
};

const DataSecurity = () => {
	return (
		<div className="help-content-rendered max-w-[1100px] mx-auto pb-32 text-left overflow-hidden">
			{/* Page Hero */}
			<motion.div {...fadeInUp} className="border-b border-gray-200/90 md:pb-6 mb-8">
				<h1 className="section-title-h1 mb-3">Is My Data Secure?</h1>
				<p className="text-gray-600 text-lg">
					Witzo includes application-level security protections, but full security depends on your deployment
					configuration.
				</p>
			</motion.div>

			{/* Overview */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-4">Overview</h2>
				<div className="space-y-4">
					<p className="text-gray-700 leading-relaxed">
						Witzo is built with multiple backend protections to secure data, prevent abuse, and reduce common web
						vulnerabilities. These protections work at application level.
					</p>
					<p className="text-gray-700 leading-relaxed">
						Infrastructure-level security depends on how and where you deploy the platform.
					</p>
				</div>
			</motion.section>

			{/* Application-Level Security Controls */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black inline-block !mb-10">Application-Level Security Controls</h2>

				<div className="space-y-10">
					{/* Helmet Security Headers */}
					<div>
						<h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
							<ShieldCheck size={20} className="text-blue-600" />
							Helmet Security Headers
						</h3>
						<p className="text-gray-700 mb-4 leading-relaxed">
							Witzo uses helmet middleware to set secure HTTP headers. These include:
						</p>
						<ul className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-4">
							{[
								"Content Security Policy (CSP)",
								"X-Frame-Options",
								"X-Content-Type-Options",
								"Referrer-Policy",
								"Strict-Transport-Security (when HTTPS enabled)",
							].map((header, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
								>
									<CheckCircle2 size={16} className="text-black shrink-0" />
									{header}
								</li>
							))}
						</ul>
						<p className="text-gray-700 text-sm italic">
							These headers reduce clickjacking, MIME sniffing, and injection risks.
						</p>
					</div>

					{/* CSRF Protection */}
					<div>
						<h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
							<UserCheck size={20} className="text-blue-600" />
							CSRF Protection
						</h3>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium  !mb-0">
								<Shield size={16} className="text-black shrink-0" />
								Mutating protected routes (such as dashboard updates) use CSRF verification.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium  !mb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								This prevents unauthorized third-party requests from executing actions on behalf of logged-in users.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<ArrowRight size={16} className="text-black shrink-0" />
								Public chat endpoints are designed separately and do not rely on session cookies.
							</li>
						</ul>
					</div>

					{/* CORS Protection */}
					<div>
						<h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
							<Globe size={20} className="text-blue-600" />
							CORS Protection
						</h3>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<ShieldCheck size={16} className="text-black shrink-0" />
								Witzo enforces CORS origin checks.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								Only allowed domains can interact with protected endpoints.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<Ban size={16} className="text-black shrink-0" />
								This prevents external domains from misusing API routes.
							</li>
						</ul>
					</div>

					{/* Input Sanitization */}
					<div>
						<h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
							<Terminal size={20} className="text-blue-600" />
							Input Sanitization
						</h3>
						<p className="text-gray-700 mb-4 leading-relaxed">
							All incoming data is sanitized before processing. This reduces the risk of:
						</p>
						<ul className="space-y-1">
							{["Script injection", "Malformed payload abuse", "Database manipulation attempts"].map((risk, i) => (
								<li
									key={i}
									className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
								>
									<ShieldAlert size={16} className="text-black shrink-0" />
									{risk}
								</li>
							))}
						</ul>
					</div>

					{/* Request Validation */}
					<div>
						<h3 className="text-lg font-bold text-black mb-4 flex items-center gap-2">
							<FileSearch size={20} className="text-blue-600" />
							Request Validation
						</h3>
						<ul className="space-y-1">
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<CheckCircle2 size={16} className="text-black shrink-0" />
								Request validation middleware ensures required fields are present and correctly formatted.
							</li>
							<li className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0">
								<Ban size={16} className="text-black shrink-0" />
								Invalid or unexpected data is rejected before reaching business logic.
							</li>
						</ul>
					</div>
				</div>
			</motion.section>

			{/* Production Hardening Considerations */}
			<motion.section {...fadeInUp} className="section-space">
				<h2 className="font-bold text-black mb-6">Production Hardening Considerations</h2>
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed">
						Application security alone is not enough. Production deployment should also include:
					</p>
					<ul className="grid grid-cols-1 md:grid-cols-2 gap-1 mb-6">
						{[
							{ text: "HTTPS with valid TLS certificates", icon: <Lock size={16} /> },
							{ text: "Firewall rules", icon: <Shield size={16} /> },
							{ text: "Database access restrictions", icon: <Database size={16} /> },
							{ text: "Environment variable protection", icon: <Key size={16} /> },
							{ text: "Secure Redis configuration", icon: <Server size={16} /> },
							{ text: "Regular dependency updates", icon: <RefreshCcw size={16} /> },
						].map((item, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-gray-50/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
							>
								{React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, {
									className: "text-black shrink-0",
								})}
								{item.text}
							</li>
						))}
					</ul>
					<div className="mx-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200/90 inline-flex items-center gap-2">
						<span className="text-xs font-bold text-blue-900 uppercase tracking-wider">Note:</span>
						<span className="text-sm text-blue-900 font-medium">Security posture depends on infrastructure setup.</span>
					</div>
				</div>
			</motion.section>

			{/* Important Notes or Limitations */}
			<motion.section {...fadeInUp} className="section-space">
				<div className="pt-10 p-6 bg-amber-50 rounded-2xl border border-amber-200">
					<div className="flex items-start gap-3 mb-6">
						<AlertCircle className="text-amber-700 mt-1 shrink-0" size={20} />
						<h2 className="text-xl font-bold text-black !mb-0">Important Notes or Limitations</h2>
					</div>
					<ul className="space-y-1 bg-white/50 rounded-xl border border-amber-200 overflow-hidden mb-6 p-2">
						{[
							"Encryption in transit depends on HTTPS configuration.",
							"Encryption at rest depends on your database and hosting provider.",
							"Security headers are active, but CSP tuning may require deployment-specific adjustments.",
						].map((note, i) => (
							<li
								key={i}
								className="flex items-center gap-4 p-3 hover:bg-white/50 transition-colors rounded-lg text-gray-700 font-medium !mb-0"
							>
								<ArrowRight size={16} className="text-amber-700 shrink-0" />
								{note}
							</li>
						))}
					</ul>
				</div>
			</motion.section>

			{/* Related Articles */}
			<motion.section {...fadeInUp} className="border-t border-gray-200/90 pt-12">
				<h3 className="text-lg font-bold text-black">Related Articles</h3>
				<div className="grid md:grid-cols-3 gap-6 mt-6">
					{[
						{ title: "Data Storage and Hosting", slug: "data-storage" },
						{ title: "Data Deletion and GDPR Considerations", slug: "data-deletion" },
						{ title: "Embedding and Installation Issues", slug: "troubleshooting" },
					].map((article, i) => (
						<div
							key={i}
							className="p-6 border border-gray-200/90 rounded-2xl hover:shadow-sm transition-all cursor-pointer group min-h-30 bg-white"
						>
							<Link href={`/help/${article.slug}`}>
								<h4 className="text-base text-gray-900 mb-4 group-hover:text-black font-medium transition-colors">
									{article.title}
								</h4>
								<div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-900 transition-colors">
									View Guide <ArrowRight size={12} className="ml-1 transition-transform group-hover:translate-x-1" />
								</div>
							</Link>
						</div>
					))}
				</div>
			</motion.section>
		</div>
	);
};

export default DataSecurity;
