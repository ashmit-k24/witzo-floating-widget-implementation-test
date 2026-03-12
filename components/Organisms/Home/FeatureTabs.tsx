"use client";

import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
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
		id: "FAQ-Automation",
		title: "FAQ Automation",
		descriptionTitle: "FAQ Automation",
		descriptionContent: "Answer common questions instantly using your trained website content.",
		Image: IMAGE_URLS.FAQ_AUTOMATION,
	},
	{
		id: "Lead-capture",
		title: "Lead Capture",
		descriptionTitle: "Lead Capture",
		descriptionContent: "Collect visitor information directly from conversations.",
		Image: IMAGE_URLS.LEAD_CAPTURE,
	},
	{
		id: "Context-aware-responses",
		title: "Context-aware responses",
		descriptionTitle: "Context-aware responses",
		descriptionContent: "Provide accurate answers based on your website pages and uploaded documents.",
		Image: IMAGE_URLS.CONTEXT_AWARE_RESPONSES,
	},
	{
		id: "Smart-human-handoff",
		title: "Smart Human Handoff",
		descriptionTitle: "Smart Human Handoff",
		descriptionContent: "Transfer complex queries to your team with full conversation context.",
		Image: IMAGE_URLS.SMART_HUMAN_HANDOFF,
	},
];

const FeatureTabs = () => {
	const TAB_DURATION = 5000;
	const [activeTab, setActiveTab] = useState(TABS[0]);
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
	const [isPaused, setIsPaused] = useState(false);

	useEffect(() => {
		// No longer using setTimeout here to avoid sync issues with CSS animation
	}, [activeTab, isPaused]);

	return (
		<>
			<section className="bg-VariantBlack border-y border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						{/* Header */}
						<div className="flex flex-col md:flex-row justify-between items-center lg:items-end p-6">
							<div className="w-full md:w-6/12 xl:w-5/12">
								<FadeInUp delay={0.3}>
									<h2 className="section-title-h2 text-white">Customer Service AI Agents That Go Beyond Basic Chat</h2>
								</FadeInUp>
							</div>
							<div className="w-full md:w-6/12 xl:w-6/12">
								<FadeInUp delay={0.6}>
									<p className="text-VariantGray">
										Witzo AI agents help your team handle customer interactions efficiently and accurately.
									</p>
								</FadeInUp>
							</div>
						</div>
					</div>
				</div>
				{/* Main Content Grid */}
				<FadeInUp delay={0.9}>
					<div
						className="border-t border-[#202026]"
						onMouseEnter={() => setIsPaused(true)}
						onMouseLeave={() => setIsPaused(false)}
					>
						<div className="container">
							<div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-x border-[#202026]">
								{/* Sidebar / Accordion */}
								<div className="lg:col-span-4 lg:border-r border-[#202026]">
									<div className="flex flex-col">
										{TABS.map((tab) => (
											<div key={tab.id} className="border-b border-[#202026] last:border-b-0 lg:last:border-b">
												<button
													onClick={() => setActiveTab(tab)}
													className={cn(
														"px-[24px] py-[24px] w-full text-left transition-all duration-300 relative group",
														activeTab.id === tab.id
															? "bg-[#FFA6641C] text-[#FFA664]"
															: "text-VariantGray hover:text-VariantGray hover:bg-white/5",
													)}
												>
													{activeTab.id === tab.id && (
														<div
															key={activeTab.id}
															style={{
																animation: `tabProgress ${TAB_DURATION}ms linear forwards`,
																animationPlayState: isPaused ? "paused" : "running",
															}}
															onAnimationEnd={() => {
																const currentIndex = TABS.findIndex((t) => t.id === activeTab.id);
																const nextIndex = (currentIndex + 1) % TABS.length;
																setActiveTab(TABS[nextIndex]);
															}}
															className="absolute left-0 bottom-0 h-[1px] w-full bg-[#FFA664]"
														/>
													)}
													<span className="text-[18px] transition-colors font-medium">{tab.title}</span>
												</button>

												{/* Accordion Content for Mobile */}
												<AnimatePresence initial={false}>
													{activeTab.id === tab.id && (
														<motion.div
															key={`content-${tab.id}`}
															initial={{ height: 0, opacity: 0 }}
															animate={{ height: "auto", opacity: 1 }}
															exit={{ height: 0, opacity: 0 }}
															transition={{ duration: 0.3, ease: "easeInOut" }}
															className="lg:hidden overflow-hidden bg-[#08080a]"
														>
															<div className="p-6 space-y-6">
																<div
																	className="relative w-full aspect-video flex items-center justify-center p-4 rounded-xl border border-[#202026]"
																	style={{
																		backgroundImage: `url(${IMAGE_URLS.TESTIMONIAL_CARDS_BG})`,
																		backgroundSize: "cover",
																		backgroundPosition: "center",
																	}}
																>
																	<div className="relative w-full h-full flex items-center justify-center">
																		<Image
																			src={tab.Image || IMAGE_URLS.TESTIMONIAL_CARDS}
																			alt={tab.title || "Feature Image"}
																			height={400}
																			width={400}
																			className="object-contain max-h-full max-w-full"
																		/>
																	</div>
																</div>
																<div className="space-y-4">
																	<h3 className="text-[20px] font-medium text-white leading-tight">
																		{tab.descriptionTitle}
																	</h3>
																	<p className="text-VariantGray text-[15px] leading-relaxed">
																		{tab.descriptionContent}
																	</p>
																	<Button
																		variant="premium"
																		size="premium"
																		className="w-full justify-between mt-4"
																		onClick={() => setIsAuthModalOpen(true)}
																	>
																		<span>Try For Free</span>
																		<MoveUpRight className="w-5 h-5 ml-2" />
																	</Button>
																</div>
															</div>
														</motion.div>
													)}
												</AnimatePresence>
											</div>
										))}
									</div>
								</div>

								{/* Middle - Chat Interface (Desktop Only) */}
								<div
									className="hidden lg:flex lg:col-span-4 border-r border-[#202026] relative"
									style={{
										backgroundImage: `url(${IMAGE_URLS.TESTIMONIAL_CARDS_BG})`,
										backgroundSize: "cover",
										backgroundPosition: "center",
									}}
								>
									<div className="h-full w-full flex flex-col justify-center relative z-10 items-center">
										<AnimatePresence mode="wait" initial={false}>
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

								{/* Right - Description (Desktop Only) */}
								<div className="hidden lg:flex lg:col-span-4 p-6 flex-col justify-between bg-[#08080a]">
									<div className="space-y-3">
										<AnimatePresence mode="wait" initial={false}>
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
										<AnimatePresence mode="wait" initial={false}>
											<motion.div
												key={activeTab.id}
												initial={{ opacity: 0, x: 20 }}
												animate={{ opacity: 1, x: 0 }}
												exit={{ opacity: 0, x: -20 }}
												transition={{ duration: 0.4 }}
											>
												<Button
													variant="premium"
													size="premium"
													className="w-full justify-between"
													onClick={() => setIsAuthModalOpen(true)}
												>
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
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>

			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</>
	);
};

export default FeatureTabs;
