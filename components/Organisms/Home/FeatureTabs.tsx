"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MoveUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import FadeInUp from "@/components/Animations/FadeInUp";

interface Product {
	name: string;
	price: string;
	image: string;
}

interface ChatMessage {
	role: "ai" | "user";
	content: string;
	products?: Product[];
}

interface TabData {
	id: string;
	title?: string;
	descriptionTitle?: string;
	descriptionContent?: string;
	chatMessages?: ChatMessage[];
	Image?: string;
}

const TABS: TabData[] = [
	{
		id: "product-recomendations",
		title: "Product Recomendations",
		descriptionTitle: "Product Recomendations",
		descriptionContent:
			"Match customers with the right products at the right time. Personalized suggestions lift conversions and build trust.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
	{
		id: "lead-generations",
		title: "Lead Generations",
		descriptionTitle: "Lead Generations",
		descriptionContent:
			"Capture high-quality leads effortlessly. Our AI handles the initial outreach and qualification so your team can focus on closing.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
	{
		id: "cross-sell-upsell",
		title: "Cross- Sell & Upsell",
		descriptionTitle: "Cross- Sell & Upsell",
		descriptionContent:
			"Boost average order value with intelligent cross-selling and upselling. Suggest complementary products that customers actually want.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
	{
		id: "personalized-discounts",
		title: "Personalized Discounts",
		descriptionTitle: "Personalized Discounts",
		descriptionContent:
			"Offer the right discount at the critical moment. Use AI to detect intent and prevent cart abandonment with perfectly timed offers.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
	{
		id: "faq-automation",
		title: "FAQ Automation",
		descriptionTitle: "FAQ Automation",
		descriptionContent:
			"Reduce support load with instant answers. Our AI learns from your knowledge base to provide accurate, 24/7 support.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
	{
		id: "smart-handoff",
		title: "Smart HandOff to Human",
		descriptionTitle: "Smart HandOff to Human",
		descriptionContent:
			"Seamlessly transition complex queries to human agents. AI ensures the agent has all the context to provide a perfect resolution.",
		Image: IMAGE_URLS.TESTIMONIAL_CARDS,
	},
];

const FeatureTabs = () => {
	const TAB_DURATION = 5000;
	const [activeTab, setActiveTab] = useState(TABS[0]);

	useEffect(() => {
		const timer = setTimeout(() => {
			const currentIndex = TABS.findIndex((t) => t.id === activeTab.id);
			const nextIndex = (currentIndex + 1) % TABS.length;
			setActiveTab(TABS[nextIndex]);
		}, TAB_DURATION);

		return () => clearTimeout(timer);
	}, [activeTab]);

	return (
		<>
			<section className="bg-VariantBlack border-y border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						{/* Header */}
						<div className="flex flex-col lg:flex-row justify-between items-center lg:items-end p-6">
							<div className="w-5/12">
								<FadeInUp delay={0.3}>
									<h2 className="section-title-h2 text-white">Customer service AI agents that sell, not just solve</h2>
								</FadeInUp>
							</div>
							<div className="w-6/12">
								<FadeInUp delay={0.6}>
									<p className="text-VariantGray">
										Text AI agents partner with your team to lift the metrics that matter, going well <br /> beyond
										queue relief.
									</p>
								</FadeInUp>
							</div>
						</div>
					</div>
				</div>
				{/* Main Content Grid */}
				<FadeInUp delay={0.9}>
					<div className="border-t border-[#202026]">
						<div className="container">
							<div className="grid grid-cols-1 lg:grid-cols-12  overflow-hidden border-x border-[#202026]">
								{/* Sidebar */}
								<div className="lg:col-span-4 border-r border-[#202026]">
									<div className="flex flex-col">
										{TABS.map((tab) => (
											<button
												key={tab.id}
												onClick={() => setActiveTab(tab)}
												className={cn(
													"px-[24px] py-[24px] text-left transition-all duration-300 relative group",
													activeTab.id === tab.id
														? "bg-[#FFA6641C] text-[#FFA664] border-b border-[#202026]"
														: "text-VariantGray border-b border-[#202026] hover:text-VariantGray hover:bg-white/5",
												)}
											>
												{activeTab.id === tab.id && (
													<motion.div
														key={tab.id}
														initial={{ width: "0%" }}
														animate={{ width: "100%" }}
														transition={{ duration: TAB_DURATION / 1000, ease: "linear" }}
														className="absolute left-0 bottom-0 h-[1px] w-full bg-[#FFA664]"
													/>
												)}
												<span className="text-[18px] transition-colors">{tab.title}</span>
											</button>
										))}
									</div>
								</div>

								{/* Middle - Chat Interface */}
								<div
									className="lg:col-span-4 p-6 border-r border-[#202026] relative"
									style={{
										backgroundImage: `url(${IMAGE_URLS.TESTIMONIAL_CARDS_BG})`,
										backgroundSize: "cover",
										backgroundPosition: "center",
									}}
								>
									<div className="h-full w-full flex flex-col justify-center relative z-10 items-center">
										<AnimatePresence mode="wait">
											<motion.div
												key={activeTab.id}
												initial={{ opacity: 0, scale: 0.98, y: 10 }}
												animate={{ opacity: 1, scale: 1, y: 0 }}
												exit={{ opacity: 0, scale: 0.98, y: -10 }}
												transition={{ duration: 0.4, ease: "easeOut" }}
												className="relative w-full aspect-video"
											>
												{activeTab.Image && (
													<Image
														src={activeTab.Image}
														alt={activeTab.title || "Feature Image"}
														height={423}
														width={423}
														className="object-cover h-full w-full my-auto"
													/>
												)}
											</motion.div>
										</AnimatePresence>
									</div>
								</div>

								{/* Right - Description */}
								<div className="lg:col-span-4 p-6 flex flex-col justify-between bg-[#08080a]">
									<div className="space-y-3">
										<AnimatePresence mode="wait">
											<motion.div
												key={activeTab.id}
												initial={{ opacity: 0, x: 20 }}
												animate={{ opacity: 1, x: 0 }}
												exit={{ opacity: 0, x: -20 }}
												transition={{ duration: 0.4 }}
											>
												<h3 className="text-[24px] mb-6 leading-tight tracking-tight text-white">
													{activeTab.descriptionTitle}
												</h3>
												<p className="text-VariantGray text-[16px]">{activeTab.descriptionContent}</p>
											</motion.div>
										</AnimatePresence>
									</div>

									<div className="mt-16 lg:mt-0">
										<AnimatePresence mode="wait">
											<motion.div
												key={activeTab.id}
												initial={{ opacity: 0, x: 20 }}
												animate={{ opacity: 1, x: 0 }}
												exit={{ opacity: 0, x: -20 }}
												transition={{ duration: 0.4 }}
											>
												<Button variant="premium" size="premium" className="w-full justify-between">
													<span>Try For Free</span>
													<MoveUpRight className="w-5 h-5 ml-2" />
												</Button>
											</motion.div>
										</AnimatePresence>
									</div>
								</div>
							</div>
						</div>
					</div>
				</FadeInUp>
			</section>

			<section className="bg-VariantBlack">
				<div className="container">
					<div className="border-x h-[160px] border-[#202026]"></div>
				</div>
			</section>
		</>
	);
};

export default FeatureTabs;
