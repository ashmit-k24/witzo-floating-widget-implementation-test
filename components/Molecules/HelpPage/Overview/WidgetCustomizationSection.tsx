"use client";

import CustomizerMock from "@/components/Molecules/HelpPage/Overview/CustomizerMock";
import { fadeInUp } from "@/components/Molecules/HelpPage/Overview/fadeInUp";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const WidgetCustomizationSection = () => (
	<section className="mb-20 grid lg:grid-cols-2 gap-20 items-center">
		<motion.div {...fadeInUp} className="relative order-1 lg:order-1">
			<CustomizerMock />

			<p className="mt-3 !mb-0">
				An implementation detail that improves performance: test widget contrast on mobile devices. Poor color contrast
				reduces usability, especially for older audiences.
			</p>
		</motion.div>
		<motion.div {...fadeInUp} className="space-y-6 order-2 lg:order-2">
			<h2 className="text-4xl font-black text-[#0f172a]  leading-tight">How to Customize the Chat Widget</h2>
			<p className="text-slate-600 leading-relaxed text-sm">
				Once training completes, you can personalize the chat widget to match your brand identity.
			</p>
			<h6>WITZO allows you to modify:</h6>
			<div className="grid grid-cols-2 gap-4">
				{["Widget color", "Chat agent name", "Logo or image", "Welcome message", "Positioning on the screen"].map(
					(item, i) => (
						<div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-white shadow-sm">
							<Check className="w-4 h-4 text-[#0f172a]" />
							<span className="text-sm text-[#0f172a]">{item}</span>
						</div>
					),
				)}
			</div>
			<p>
				Design may seem secondary, but Stanford Web Credibility research shows that visual consistency directly affects
				perceived trust. If the widget feels disconnected from your brand, engagement drops.
			</p>
		</motion.div>
	</section>
);

export default WidgetCustomizationSection;
