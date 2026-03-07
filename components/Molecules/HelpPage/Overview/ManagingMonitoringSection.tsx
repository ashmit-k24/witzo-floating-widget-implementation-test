"use client";

import { motion } from "framer-motion";
import { HelpCircle, BarChart3, Database, MessageSquare } from "lucide-react";
import AnalyticsMock from "@/components/Molecules/HelpPage/Overview/AnalyticsMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const ManagingMonitoringSection = () => (
	<section className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="relative order-1 lg:order-1">
			<AnalyticsMock />
		</motion.div>
		<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-2">
			<div className="inline-flex px-4 py-1.5 rounded-xl bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest border border-slate-200">
				Section 06
			</div>
			<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">
				Managing and Monitoring <br /> Through the Dashboard
			</h2>
			<p className="text-slate-600 leading-relaxed text-sm">
				After going live, the dashboard becomes your control center for conversations, analytics, and updates.
			</p>
			<ul className="space-y-4 pt-2 ">
				{[
					{ label: "Conversation logs", icon: MessageSquare },
					{ label: "User questions", icon: HelpCircle },
					{ label: "Engagement volume", icon: BarChart3 },
					{ label: "Training source list", icon: Database },
				].map((item, i) => (
					<li key={i} className="flex items-center gap-4">
						<div className="w-8 h-8 rounded-lg bg-white border border-gray-100 shadow-sm flex items-center justify-center shrink-0">
							<item.icon className="w-4 h-4 text-violet-600" />
						</div>
						<span className="text-sm font-bold text-slate-700">{item.label}</span>
					</li>
				))}
			</ul>
			<p className="text-slate-500 text-xs italic font-medium pt-2">
				&quot;Many founders discover recurring questions that were never clearly addressed on their service pages. The
				AI agent becomes a feedback mechanism.&quot;
			</p>
			<div className="mt-6 p-4 rounded-xl bg-violet-50 border border-violet-100 flex items-center gap-4">
				<div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-violet-600 font-black text-[10px]">
					88%
				</div>
				<p className="text-[11px] text-violet-800 font-medium leading-relaxed">
					According to Salesforce, <b>88 percent</b> of customers expect faster responses than in previous years.
					Monitoring ensures your AI meets this.
				</p>
			</div>
		</motion.div>
	</section>
);

export default ManagingMonitoringSection;
