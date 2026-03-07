"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import DashboardMock from "@/components/Molecules/HelpPage/Overview/DashboardMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const SignupDashboardSection = () => (
	<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="relative order-2 lg:order-2">
			<DashboardMock />
		</motion.div>
		<motion.div {...fadeInUp} className="space-y-6 order-1 lg:order-1">
			<h2 className="section-title-h2 text-[#0f172a]  leading-tight">What Happens After You Sign Up</h2>
			<div className="space-y-1 text-slate-600 leading-relaxed text-sm">
				<p className="!mb-2">
					After registration, users are redirected to their dashboard where they can create their first AI agent and
					begin the setup process.
				</p>
				<p className="!mb-2">
					The account creation flow is intentionally lightweight. There is no server configuration or hosting setup
					required. Once inside the dashboard, you initiate agent creation by entering your website URL.
				</p>
				<p className="!mb-2">
					From there, WITZO begins scraping and preparing the content. Depending on site size, this can take a short
					period of time. A website with 20 to 50 pages typically completes quickly. Larger sites may require additional
					processing time.
				</p>
				<p className="!mb-2">
					You are not locked into the first scrape. If you update your website later, you can re scrape and retrain the
					agent.
				</p>
			</div>
			<div className="p-4 rounded-2xl bg-indigo-50 text-indigo-900 flex gap-4 items-start">
				<AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-2" />
				<p className="text-[12px] !mb-0">
					One nuance that often goes unmentioned: if your site uses heavy JavaScript rendering, ensure the pages are
					crawlable. AI training depends on accessible content. If search engines struggle to render your pages,
					scraping systems may as well.
				</p>
			</div>
		</motion.div>
	</section>
);

export default SignupDashboardSection;
