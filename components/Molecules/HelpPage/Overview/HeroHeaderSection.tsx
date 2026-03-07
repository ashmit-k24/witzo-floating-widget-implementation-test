"use client";

import { motion } from "framer-motion";
import DashboardMock from "@/components/Molecules/HelpPage/Overview/DashboardMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const HeroHeaderSection = () => (
	<motion.div
		{...fadeInUp}
		className="mb-20 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-12"
	>
		<div className="flex-1 space-y-6">
			<h1 className="section-title-h1 text-[#0f172a]">Getting Started for WITZO: From Website URL to Live AI Agent</h1>
			<p className=" text-[#0f172a] !mb-1">
				Most business owners donâ€™t need another software dashboard. They need faster responses, better lead
				filtering, and a practical way to turn website traffic into conversations. Getting started for WITZO is designed
				around that reality. Instead of building an AI agent from scratch, you sign up, enter your website URL, review
				what gets scraped, customize the chat widget, and embed a small script. That is the core workflow.
			</p>
			<p className=" text-[#0f172a] !mb-1">
				This approach matters because speed to deployment often determines adoption. According to HubSpot, 90 percent of
				customers expect an immediate response when they have a support question. At the same time, Harvard Business
				Review reports that companies responding to leads within five minutes are 21 times more likely to qualify them.
				Static websites cannot meet those expectations. A properly deployed AI agent can.
			</p>
			<p className=" text-[#0f172a] !mb-1">
				What follows is a practical walkthrough of how WITZO moves from registration to live deployment, and what you
				should pay attention to along the way.
			</p>
		</div>
		<div className="flex-1 w-full max-w-lg relative group">
			<div className="absolute -inset-4 bg-gradient-to-tr from-violet-100 to-fuchsia-100 rounded-[32px] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
			<DashboardMock />
		</div>
	</motion.div>
);

export default HeroHeaderSection;
