"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

		let ctx: gsap.Context;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					ctx = gsap.context(() => {
						gsap.registerPlugin(ScrollTrigger);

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
							},
						});

						textBlocks.forEach((block, blockIndex) => {
							const words = block.querySelectorAll(".word");

							// Initial state for words in this block
							gsap.set(words, {
								opacity: 0.2, // Lower initial opacity for better contrast
								filter: "blur(4px)",
								y: 10,
							});

							// Set the block itself to visible when its turn starts
							tl.to(block, {
								opacity: 1,
								duration: 0.1,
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

					setTimeout(() => {
						ScrollTrigger.refresh();
					}, 100);

					observer.disconnect();
				}
			},
			{ threshold: 0.1 },
		);

		observer.observe(section);

		return () => {
			observer.disconnect();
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
				className="lg:max-w-[55%] mx-auto px-4 md:px-6 relative w-full h-screen flex items-center justify-center"
			>
				{texts.map((text, tIndex) => (
					<h2
						key={tIndex}
						className="text-block text-4xl px-2 lg:text-5xl xl:text-[54px] !font-normal !leading-[1.1] md:leading-[1.3] text-center absolute"
						style={{
							opacity: 0, // All hidden initially, GSAP will show them
						}}
					>
						{text.split(" ").map((word, wIndex) => (
							<span
								key={wIndex}
								className="word inline-block mr-[0.3em] mb-2 text-white/60"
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
