"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IMAGE_URLS } from "@/constants/images.constants";
import { LOTTIE_URLS } from "@/constants/lotties.constants";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { DotLottieCanvas } from "@/hooks/DotLottieCanvas";

const HeroSection = () => {
	return (
		<section className="HeroSection relative md:min-h-screen overflow-hidden pt-12 pb-10 bg-[linear-gradient(360deg,rgba(123,9,248,0.14)_0%,rgba(243,70,75,0.1)_49.39%,rgba(250,189,167,0)_100%)]">
			<div className="pointer-events-none absolute inset-0 z-0">
				<motion.div
					className="hero-bg-left absolute bottom-0 left-0 h-[280px] w-[220px] md:h-[380px] md:w-[280px] lg:h-[520px] lg:w-[360px]"
					initial={{ opacity: 0, x: -50, scale: 0.9 }}
					whileInView={{ opacity: 1, x: 0, scale: 1 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
				>
					<Image
						src={IMAGE_URLS.HEROSECTION_LEFT_BG_ELEMENTS}
						alt=""
						fill
						sizes="(max-width: 767px) 220px, (max-width: 1024px) 280px, 360px"
						className="object-contain object-left-bottom"
					/>
				</motion.div>
				<motion.div
					className="hero-bg-right absolute right-0 bottom-0  w-[220px] h-full md:w-[300px]  lg:w-[420px]"
					initial={{ opacity: 0, x: 50, scale: 0.96 }}
					whileInView={{ opacity: 1, x: 0, scale: 1 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
				>
					<Image
						src={IMAGE_URLS.HEROSECTION_RIGHT_BG_ELEMENTS}
						alt=""
						fill
						sizes="(max-width: 767px) 220px, (max-width: 1024px) 300px, 420px"
						className="object-contain object-right-bottom"
					/>
				</motion.div>
			</div>
			<div className="container relative z-10">
				{/* TOP */}
				<div className="top-section mx-auto text-center max-w-235">
					<h1 className="section-title-h1 mb-5">
						AI chat agent that turns
						<br /> website <span className="bg-brand-gradient bg-clip-text text-transparent"> visitors into leads</span>
					</h1>

					<p className="w-10/12 mx-auto">
						Witzo&apos;s AI agents learn from your content, engage every visitor, & handle support, leads, and
						automation automatically in just 3 steps.
					</p>
				</div>

				{/* CTA */}
				<div className="cta-section mt-8 flex flex-col items-center gap-3">
					<div className="flex items-center w-full max-w-[420px] rounded-full bg-white backdrop-blur-md p-1 border border-white/40">
						<Input
							type="email"
							placeholder="Enter your website URL"
							className="border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent placeholder:text-[#B3B3B3] placeholder:text-[14px] px-4 h-12"
						/>

						<Button className="bg-brand-gradient text-white rounded-full px-6 h-11">Start Training</Button>
					</div>

					<p className="text-center bg-[linear-gradient(180deg,#7B09F8_-62%,#F44749_127.47%,#CC3283_127.47%)] bg-clip-text text-transparent text-[14px] font-bold">
						Try free for 30days
					</p>
				</div>

				{/* VISUAL */}
				<div className="bottom-section pt-16 relative flex justify-center">
					{/* MAIN CHAT */}
					<DotLottieCanvas
						src={LOTTIE_URLS.HEROSECTION_LOTTIE}
						className="mx-auto hero-main w-full h-[250px] md:h-[450px]"
						width={700}
						height={620}
						aria-label="Hero chatbot animation"
					/>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
