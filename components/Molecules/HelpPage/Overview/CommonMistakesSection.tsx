"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const mistakes = [
	{ title: "Irrelevant Pages", desc: "Training on irrelevant pages reduces answer precision." },
	{ title: "Ignoring Fallback Data", desc: "Ignoring fallback data slows optimization." },
	{ title: "Over-Customization", desc: "Over-customizing the welcome message can make the chat agent feel scripted." },
	{ title: "Sales Alignment", desc: "Failing to align sales teams with AI-generated leads weakens the effort." },
];

const CommonMistakesSection = () => (
	<motion.section {...fadeInUp} className="mb-20 mt-20">
		<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
			<div>
				<div className="flex items-center gap-3 mb-4">
					<div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50">
						<AlertCircle className="w-6 h-6 text-red-500" strokeWidth={2} />
					</div>
					<h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">Common Mistakes</h2>
				</div>
				<p className="text-lg md:text-xl text-gray-500 max-w-2xl font-medium mt-6">
					Avoid these pitfalls during your setup to ensure <br className="hidden md:block" /> your AI agent performs at
					its best.
				</p>
			</div>
		</div>

		<div className="grid md:grid-cols-2 gap-6">
			{mistakes.map((m, i) => (
				<div
					key={i}
					className="group relative bg-white border border-gray-200/60 p-10 md:p-12 rounded-[2rem] overflow-hidden hover:border-gray-300 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 min-h-[260px] flex flex-col justify-end"
				>
					<div className="absolute top-0 right-0 p-8 text-gray-100 group-hover:text-red-50 transition-all duration-500 transform group-hover:scale-110 pointer-events-none origin-top-right">
						<span className="text-9xl font-black font-mono tracking-tighter block leading-none">
							{(i + 1).toString().padStart(2, "0")}
						</span>
					</div>

					<div className="relative z-10">
						<h4 className="text-2xl font-bold text-gray-900 mb-4">{m.title}</h4>
						<p className="text-gray-600 text-lg leading-relaxed max-w-[90%]">{m.desc}</p>
					</div>
				</div>
			))}
		</div>

		<div className="mt-16 text-center">
			<span className="inline-block px-4 py-2 bg-gray-50 text-gray-500 text-sm font-semibold tracking-wide rounded-full border border-gray-200">
				Clarity in workflow matters as much as the technology itself.
			</span>
		</div>
	</motion.section>
);

export default CommonMistakesSection;
