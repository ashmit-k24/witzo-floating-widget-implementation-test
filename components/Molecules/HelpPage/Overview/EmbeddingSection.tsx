"use client";

import { motion } from "framer-motion";
import EmbedCodeMock from "@/components/Molecules/HelpPage/Overview/EmbedCodeMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";

const EmbeddingSection = () => (
	<section className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-1">
			<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">Embedding the AI Agent on Your Website</h2>
			<div className="space-y-4 text-slate-600 leading-relaxed text-sm">
				<p className="!mb-2">
					After customization, WITZO generates an embed script that can be placed in your website&apos;s codebase.
				</p>
				<p className="!mb-2">
					This script is typically inserted before the closing body tag. For WordPress users, it can be added through a
					footer file or a header and footer plugin. For custom sites, developers place it within the global template.
				</p>

				<p className="!mb-2">
					The deployment is lightweight. There is no requirement for additional plugins unless your platform demands it.
				</p>
				<p className="!mb-2">
					Once added, the AI agent becomes active immediately. There is no additional activation sequence.
				</p>
				<p className="!mb-2">
					One realistic limitation to consider: if your website has strict content security policies, ensure the script
					domain is allowed. This is common in enterprise environments.
				</p>
			</div>
		</motion.div>
		<motion.div {...fadeInUp} className="relative order-1 lg:order-2">
			<EmbedCodeMock />
		</motion.div>
	</section>
);

export default EmbeddingSection;
