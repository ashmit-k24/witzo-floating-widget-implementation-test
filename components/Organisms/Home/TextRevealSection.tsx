"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger outside the component to ensure it's only registered once
if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const TextRevealSection = () => {
	const sectionRef = useRef<HTMLDivElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const texts = [
		"Launch an AI chatbot trained on your own content.",
		"Control what it learns, customize the widget, and go live instantly.",
		"Built for modern websites and growing businesses.",
	];

	useEffect(() => {
		const section = sectionRef.current;
		const container = containerRef.current;
		if (!section || !container) return;

		const ctx = gsap.context(() => {
			const textBlocks = container.querySelectorAll(".text-block");
			if (textBlocks.length === 0) return;

			gsap.set(textBlocks, {
				opacity: 0,
				y: 16,
			});

			gsap.set(textBlocks[0], {
				opacity: 1,
				y: 0,
			});

			textBlocks.forEach((block, blockIndex) => {
				const words = block.querySelectorAll(".word");
				gsap.set(words, {
					opacity: blockIndex === 0 ? 0.24 : 0.18,
					y: 4,
					filter: "blur(5px)",
				});
			});

			const tl = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: "+=300%",
					scrub: 2,
					pin: true,
					pinSpacing: true,
					anticipatePin: 1,
					// markers: true, // Set to true for debugging if needed
				},
			});

			textBlocks.forEach((block, blockIndex) => {
				const words = block.querySelectorAll(".word");

				if (blockIndex > 0) {
					tl.to(
						block,
						{
							opacity: 1,
							y: 0,
							duration: 0.6,
							ease: "power2.out",
						},
						">",
					);
				}

				tl.to(words, {
					opacity: 1,
					y: 0,
					filter: "blur(0px)",
					stagger: 0.07,
					duration: 0.55,
					ease: "power2.out",
				});

				if (blockIndex < textBlocks.length - 1) {
					tl.to(
						block,
						{
							opacity: 0,
							y: -10,
							filter: "blur(2px)",
							duration: 0.7,
							ease: "power2.inOut",
						},
						"+=0.45",
					);
				}
			});
		}, sectionRef);

		// Refresh ScrollTrigger to ensure correct positions
		setTimeout(() => {
			ScrollTrigger.refresh();
		}, 100);

		return () => {
			if (ctx) ctx.revert();
		};
	}, []);

	return (
		<section
			ref={sectionRef}
			className="bg-VariantBlack min-h-screen flex items-center justify-center relative overflow-hidden"
		>
			<div
				ref={containerRef}
				className="lg:max-w-[60%] mx-auto px-4 md:px-6 relative w-full h-screen flex items-center justify-center"
			>
				{texts.map((text, tIndex) => (
					<h2
						key={tIndex}
						className="text-block text-4xl px-2 lg:text-5xl xl:text-[54px] !font-normal !leading-[1.1] md:leading-[1.3] text-center absolute"
						style={{
							opacity: tIndex === 0 ? 1 : 0,
						}}
					>
						{text.split(" ").map((word, wIndex) => (
							<span key={wIndex} className="word inline-block mr-[0.28em] text-white">
								{word}
							</span>
						))}
					</h2>
				))}
			</div>
		</section>
	);
};

export default TextRevealSection;
