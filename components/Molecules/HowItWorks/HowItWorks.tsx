"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { VIDEO_URLS } from "@/constants/videos.constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, Variants } from "framer-motion";
import dynamic from "next/dynamic";
import { useDeviceType } from "@/hooks/useDeviceType";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const steps = [
	{
		id: 1,
		roman: "I",
		title: "Let’s train your<br/>AI chat agent",
		description:
			"Add your website URL. Your Agent  reads every page and learns your business  products, FAQs, policies, all of it.",
		video_webm: VIDEO_URLS.LETS_TRAIN_AGENT,
		video_mov: VIDEO_URLS.LETS_TRAIN_AGENT_MOV,
	},
	{
		id: 2,
		roman: "II",
		title: "Customize your<br/> chat widget",
		description: "Adjust size, placement, colors, and branding to match your website perfectly.",
		video_webm: VIDEO_URLS.CUSTOMIZE_WIDGET_VIDEO,
		video_mov: VIDEO_URLS.CUSTOMIZE_WIDGET_MOV,
	},
	{
		id: 3,
		roman: "III",
		title: "Go live with your<br/> AI chat agent",
		description: "Copy and paste a simple script into your website, and your AI chat agent is live instantly.",
		video_webm: VIDEO_URLS.EMBED_CODE,
		video_mov: VIDEO_URLS.EMBED_CODE_MOV,
	},
];

const containerVariants: Variants = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
		},
	},
};

const itemVariants: Variants = {
	hidden: { opacity: 0, y: 40, scale: 0.9 },
	show: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			type: "spring",
			bounce: 0.4,
			duration: 0.8,
		},
	},
};

const HowItWorks = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const pinnedRef = useRef<HTMLDivElement>(null);
	const [activeStep, setActiveStep] = useState(0);
	const [isVisible, setIsVisible] = useState(false);
	const { isApple } = useDeviceType();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Track when the bottom section enters the viewport
	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				// We do a simple fallback so we only turn it on, preventing flicker if they scroll up fast
				if (entry.isIntersecting) {
					setIsVisible(true);
				}
			},
			{ threshold: 0.5 }, // Trigger it later when we reach halfway down the bottom section
		);

		if (pinnedRef.current) {
			observer.observe(pinnedRef.current);
		}

		return () => observer.disconnect();
	}, []);

	// Setup GSAP Animations for the Pinned Section
	useGSAP(
		() => {
			if (!isVisible) return;

			const st = ScrollTrigger.create({
				trigger: pinnedRef.current,
				start: "top top",
				end: "+=300%", // 3 steps, so 300% of viewport height to scroll
				pin: true,
				pinSpacing: true,
				scrub: 0.5,
				invalidateOnRefresh: true,
				onUpdate: (self) => {
					const progress = self.progress;
					if (progress < 0.33) {
						setActiveStep(0);
					} else if (progress >= 0.33 && progress < 0.66) {
						setActiveStep(1);
					} else {
						setActiveStep(2);
					}
				},
			});

			// Force calculation after any potential image load/hydration layout shifts
			const timer = setTimeout(() => {
				ScrollTrigger.refresh();
			}, 100);

			return () => {
				clearTimeout(timer);
				st.kill();
			};
		},
		{ scope: sectionRef, dependencies: [isVisible] },
	);

	return (
		<section ref={sectionRef} className="HowItWorks bg-black relative min-h-screen overflow-hidden">
			{/* STATIC INTRO (Framer Motion Animation) */}
			<motion.div
				variants={containerVariants}
				initial="hidden"
				whileInView="show"
				viewport={{ once: true, amount: 0.5 }}
				className="top-section pt-20 md:pt-32 left-[50%] -translate-x-[50%] md:translate-x-0 md:left-60 pb-10 max-w-[180px] md:max-w-[355px] text-center md:text-left flex flex-col items-start relative z-10 "
			>
				<motion.div variants={itemVariants} className="mb-8 mx-auto md:ml-[initial]">
					<div className="mx-auto">
						<Image
							src={IMAGE_URLS.HOW_IT_WORKS_FACE}
							alt="How It Works Logo"
							width={64}
							height={64}
							className="w-16 h-16 drop-shadow-2xl"
						/>
					</div>
				</motion.div>
				<motion.h2
					variants={itemVariants}
					className="text-white text-[37.81px] lg:text-[64px] font-medium mx-auto md:mx-[initial] "
				>
					How it
					<br className="block!" />
					<span className="font-bold text-[53.16px] md:text-[90px] leading-none -mt-2 inline-block">works</span>
				</motion.h2>
				<motion.p
					variants={itemVariants}
					className="text-white/80 text-[16px] lg:text-[18px] font-medium max-w-[320px] mt-7.5 leading-relaxed"
				>
					A simple process to launch your AI chat agent.
				</motion.p>
			</motion.div>

			{/* PINNED SECTION (Stays fixed while user scrolls to trigger steps) */}
			<div
				ref={pinnedRef}
				className="bottom-section h-screen w-full flex items-center justify-center px-6 lg:px-20 relative overflow-hidden bg-black"
			>
				<div className="bg-[#1B003A] w-6/12 blur-[200px] absolute -bottom-[50%] aspect-square"></div>

				<div className="absolute left-0 top-0 h-full ">
					<Image
						src={IMAGE_URLS.HOW_IT_WORKS_PERSPECTIVE_GRID}
						alt="Perspective Grid"
						width={1000}
						height={1000}
						className="object-contain h-full w-full z-0"
					/>
				</div>
				{/* Subtle grid background to match the screenshot vibe */}
				<div
					className="absolute inset-x-0 bottom-0 h-2/3 w-1/2 opacity-20 pointer-events-none"
					style={{
						backgroundImage:
							"linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
						backgroundSize: "40px 40px",
					}}
				/>

				<div className="max-w-7xl w-full h-full flex flex-col lg:flex-row items-center gap-10 pt-[20%] sm:pt-[40%] xl:pt-0 lg:gap-24 relative z-10">
					{/* LEFT: IMAGE STACK */}
					<div className="left-section w-full lg:w-1/2 h-[50vh] lg:h-full relative flex items-center justify-center pt-20 lg:pt-0">
						{steps.map((step, idx) => (
							<div
								key={`img-${step.id}`}
								className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center lg:justify-start
                                    ${idx === activeStep ? "opacity-100 z-10" : "opacity-0 z-0"}`}
							>
								<div className="relative w-full max-w-[600px] aspect-square">
									{mounted && (
										<ReactPlayer
											src={isApple ? step.video_mov : step.video_webm}
											playing
											loop
											muted
											playsInline
											autoPlay
											width="100%"
											height="100%"
										/>
									)}
								</div>
							</div>
						))}
					</div>

					{/* RIGHT: CONTENT STACK */}
					<div className="right-section w-full lg:w-1/2 md:h-full flex flex-col justify-center max-w-lg lg:pl-10">
						{/* ROMAN NUMERAL INDICATORS */}
						<div className="flex justify-center md:justify-start gap-4 mb-10 md:mb-15 w-full">
							{steps.map((step, idx) => {
								const isActive = idx === activeStep;
								const isPassed = idx < activeStep;
								return (
									<div
										key={`ind-${step.id}`}
										className={`w-12 h-12 lg:w-15 lg:h-15 rounded-[14px] flex items-center justify-center text-[16px] lg:text-[22px] font-medium transition-all duration-500
                                            ${isActive || isPassed ? "text-white" : "bg-[#18181B] text-[#71717A]"}`}
										style={{
											background: isActive || isPassed ? "linear-gradient(180deg, #7B09F8 0%, #F4464A 100%)" : "",
										}}
									>
										{step.roman}
									</div>
								);
							})}
						</div>

						{/* TEXT CONTENT (Crossfading) */}
						<div className="relative h-[220px] w-full">
							{steps.map((step, idx) => (
								<div
									key={`text-${step.id}`}
									className={`absolute inset-0 flex flex-col justify-start transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]
                                        ${
																					idx === activeStep
																						? "opacity-100 translate-x-0"
																						: idx < activeStep
																							? "opacity-0 -translate-y-8"
																							: "opacity-0 translate-y-8"
																				}`}
								>
									<h3
										className="text-white text-[32px] text-center md:text-left sm:text-[40px] lg:text-[52px] font-medium leading-[1.1] tracking-tight mb-6 md:mb-7.5"
										dangerouslySetInnerHTML={{ __html: step.title }}
									/>
									<p className="text-white text-lg lg:text-[18px] text-center md:text-left leading-normal md:w-11/12">
										{step.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HowItWorks;
