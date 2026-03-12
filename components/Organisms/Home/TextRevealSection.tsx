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

				// Initial state for words in this block
				gsap.set(words, {
					opacity: 0.5, // Lower initial opacity for better contrast
					filter: "blur(3px)",
					y: 10,
				});

				// Fade in the block (if not already visible)
				tl.to(block, {
					opacity: 1,
					duration: 0.2,
					ease: "power2.inOut",
				});

				// Reveal this block's words
				tl.to(words, {
					opacity: 1,
					filter: "blur(0px)",
					y: 0,
					color: "rgba(255, 255, 255, 1)",
					stagger: 0.1,
					ease: "power2.out",
				});

				// If not the last block, fade it out to make room for the next
				if (blockIndex < textBlocks.length - 1) {
					tl.to(
						block,
						{
							opacity: 0,
							y: -20,
							filter: "blur(5px)",
							duration: 1,
							ease: "power2.inOut",
						},
						"+=0.5",
					); // Pause briefly before switching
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
							opacity: tIndex === 0 ? 1 : 0, // Show the first block initially (blurred) so the section isn't blank
						}}
					>
						{text.split(" ").map((word, wIndex) => (
							<span
								key={wIndex}
								className="word inline-block mr-[0.3em] mb-2 text-white/40"
								style={{ filter: "blur(3px)" }}
							>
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
