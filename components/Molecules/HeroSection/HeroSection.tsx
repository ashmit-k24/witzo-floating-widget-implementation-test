"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IMAGE_URLS } from "@/constants/images.constants";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import React, { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const HeroSection = () => {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!containerRef.current) {
			return;
		}

		const ctx = gsap.context(() => {
			const q = gsap.utils.selector(containerRef);

			// First timeline for top section and main chat window
			gsap
				.timeline({
					defaults: { ease: "power3.out" },
					scrollTrigger: {
						trigger: containerRef.current,
						start: "top 78%",
						// once: true,
					},
				})
				.from(
					q(".hero-bg-left"),
					{
						opacity: 0,
						x: -50,
						scale: 0.9,
						duration: 0.9,
					},
					0,
				)
				.from(
					q(".hero-bg-right"),
					{
						opacity: 0,
						x: 50,
						scale: 0.96,
						duration: 0.9,
					},
					0.05,
				)
				.from(q(".top-section > *"), {
					opacity: 0,
					y: 40,
					scale: 0.96,
					duration: 0.8,
					stagger: 0.14,
				})
				.from(
					q(".cta-section"),
					{
						opacity: 0,
						y: 28,
						scale: 0.97,
						duration: 0.65,
					},
					"-=0.3",
				)
				.from(
					q(".hero-main"),
					{
						opacity: 0,
						y: 70,
						scale: 0.94,
						duration: 1.05,
					},
					"-=0.35",
				);

			// Second timeline for floating elements
			gsap
				.timeline({
					defaults: { ease: "power3.out" },
					scrollTrigger: {
						trigger: containerRef.current,
						start: "50% 55%",
						// once: true,
						// markers: true
					},
				})
				.from(
					q(".floating"),
					{
						opacity: 0,
						y: 36,
						scale: 0.86,
						duration: 1,
						stagger: 0.2,
						ease: "back.out(1.7)",
					},
					0,
				);
		}, containerRef);

		return () => ctx.revert();
	}, []);

	return (
		<section
			ref={containerRef}
			className="HeroSection relative min-h-screen overflow-hidden pt-10 pb-10 bg-[linear-gradient(360deg,rgba(123,9,248,0.14)_0%,rgba(243,70,75,0.1)_49.39%,rgba(250,189,167,0)_100%)]"
		>
			<div className="pointer-events-none absolute inset-0 z-0">
				<div className="hero-bg-left absolute bottom-0 left-0 h-[280px] w-[220px] md:h-[380px] md:w-[280px] lg:h-[520px] lg:w-[360px]">
					<Image
						src={IMAGE_URLS.HEROSECTION_LEFT_BG_ELEMENTS}
						alt=""
						fill
						sizes="(max-width: 767px) 220px, (max-width: 1024px) 280px, 360px"
						className="object-contain object-left-bottom"
					/>
				</div>
				<div className="hero-bg-right absolute right-0 bottom-0  w-[220px] h-full md:w-[300px]  lg:w-[420px]">
					<Image
						src={IMAGE_URLS.HEROSECTION_RIGHT_BG_ELEMENTS}
						alt=""
						fill
						sizes="(max-width: 767px) 220px, (max-width: 1024px) 300px, 420px"
						className="object-contain object-right-bottom"
					/>
				</div>
			</div>
			<div className="container relative z-10">
				{/* TOP */}
				<div className="top-section mx-auto text-center max-w-235">
					<h1 className="section-title-h1 mb-7.5">
						AI Chatbot for Websites
						<br /> That Learns From{" "}
						<span className="bg-brand-gradient bg-clip-text text-transparent">Your Content</span>
					</h1>

					<p className="w-10/12 mx-auto">
						Train an AI agent on your website in minutes. Witzo learns from your website pages and documents to answer
						visitor questions automatically.
					</p>
				</div>

				{/* CTA */}
				<div className="cta-section mt-8 flex flex-col items-center gap-3">
					<div className="flex items-center w-full max-w-[420px] rounded-full bg-white backdrop-blur-md p-1 border border-white/40">
						<Input
							type="email"
							placeholder="Enter your business email"
							className="border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent placeholder:text-[#B3B3B3] placeholder:text-[14px] px-4 h-12"
						/>

						<Button className="bg-brand-gradient text-white rounded-full px-6 h-11">Start for free</Button>
					</div>

					<p className="text-center bg-[linear-gradient(180deg,#7B09F8_-62%,#F44749_127.47%,#CC3283_127.47%)] bg-clip-text text-transparent text-[14px] font-bold">
						30 Days free trial
					</p>
				</div>

				{/* VISUAL */}
				<div className="bottom-section pt-16 relative flex justify-center">
					{/* MAIN CHAT */}
					<Image
						src={IMAGE_URLS.HEROSECTION_WITZO_CHAT_WINDOW}
						alt="chat-window"
						width={520}
						height={620}
						className="mx-auto hero-main"
					/>

					{/* PROFILE 1 (with pulse) */}
					<div className="floating absolute left-[20%] top-[20%] z-20">
						<div className="relative w-[44px] h-[44px]">
							{/* OUTER */}
							<span className="absolute inset-0 rounded-full bg-white/50 scale-150 animate-[pulse_3s_ease-in-out_infinite]" />

							{/* INNER SCALE */}
							<span className="absolute inset-0 rounded-full bg-white/70 animate-[scaleUp_2s_ease-in-out_infinite] [@keyframes scaleUp{0%,100%{transform:scale(1.25)}50%{transform:scale(1.5)}}]" />

							<Image
								src={IMAGE_URLS.HEROSECTION_PROFILE_ELEMENT_1}
								alt="profile-1"
								fill
								className="rounded-full object-cover shadow-lg relative z-10"
							/>
						</div>
					</div>

					{/* PROFILE 2 */}
					<div className="floating absolute left-[24%] bottom-[55%] z-20">
						<Image
							src={IMAGE_URLS.HEROSECTION_PROFILE_ELEMENT_2}
							alt="profile-2"
							width={60}
							height={60}
							className="rounded-full shadow-lg"
						/>
					</div>

					{/* STAR */}
					<div className="floating absolute left-[22%] top-[55%] z-20">
						<Image src={IMAGE_URLS.WITZO_HEROSECTION_STAR_LOGO} alt="star" width={150} height={150} />
					</div>

					{/* CALENDAR */}
					<div className="floating absolute right-[18%] top-[35%] z-20">
						<Image src={IMAGE_URLS.CALENDAR_DESIGN} alt="calendar" width={300} height={400} />
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
