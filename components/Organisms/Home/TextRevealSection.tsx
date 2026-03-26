"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import SplitType from "split-type";
import useIsomorphicLayoutEffect from "@/hooks/useIsomorphicLayoutEffect";

if (typeof window !== "undefined") {
	gsap.registerPlugin(ScrollTrigger);
}

const TextRevealSection = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const sentences = [
		"Launch an AI chat agent trained on your own content in 3 steps",
		"Scale your customer support with intelligent automation",
	];

	useIsomorphicLayoutEffect(() => {
		if (!containerRef.current || !sectionRef.current) return;

		const splits: SplitType[] = [];
		let masterTl: gsap.core.Timeline | null = null;
		let hasInitialized = false;

		const initializeGsap = () => {
			if (hasInitialized || !containerRef.current || !sectionRef.current) return;
			hasInitialized = true;

			const revealItems = containerRef.current.querySelectorAll(".reveal-item");

			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: sectionRef.current,
					start: "top top",
					end: `+=${sentences.length * 200}%`,
					pin: true,
					scrub: 1,
				},
			});
			masterTl = timeline;

			revealItems.forEach((item, index) => {
				const textElement = item.querySelector(".reveal-text") as HTMLElement;
				if (!textElement) return;

				const split = new SplitType(textElement, { types: "words,chars" });
				splits.push(split);

				gsap.set(split.chars, {
					color: "#f5f5f5",
					WebkitTextFillColor: "#f5f5f5",
					opacity: 1,
				});

				if (index === 0) {
					timeline.set(item, { autoAlpha: 1, y: 0 }, 0);
				} else {
					timeline.to(item, {
						autoAlpha: 1,
						duration: 0.8,
						ease: "power2.out",
					});
				}

				timeline.to(split.chars, {
					color: "transparent",
					WebkitTextFillColor: "transparent",
					textShadow: "0 0 0px transparent",
					stagger: 0.1,
					duration: 1.5,
					ease: "none",
				});

				timeline.to({}, { duration: 1.5 });

				if (index < sentences.length - 1) {
					timeline.to(item, {
						autoAlpha: 0,
						y: -30,
						duration: 1,
						ease: "sine.in",
					});
				}
			});
		};

		const observer = new IntersectionObserver(
			(entries) => {
				const [entry] = entries;
				if (!entry?.isIntersecting) return;
				initializeGsap();
				observer.disconnect();
			},
			{ root: null, threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
		);

		observer.observe(sectionRef.current);

		return () => {
			observer.disconnect();
			masterTl?.scrollTrigger?.kill();
			masterTl?.kill();
			splits.forEach((split) => {
				try {
					split.revert();
				} catch (error) {
					// SplitType mutates the DOM; on route changes the node can already be gone.
					console.warn("Skipping SplitType cleanup after DOM removal", error);
				}
			});
		};
	}, [sentences.length]);

	return (
		<section ref={sectionRef} className="relative bg-white overflow-hidden min-h-screen">
			<div className="container mx-auto px-4 h-screen flex items-center justify-center">
				<div ref={containerRef} className="relative w-full max-w-6xl h-[450px] flex items-center justify-center">
					{sentences.map((text, i) => (
						<div
							key={i}
							className="reveal-item absolute inset-0 flex items-center justify-center text-center opacity-0 invisible"
						>
							<h2
								className="reveal-text absolute text-[34px] md:text-[64px] font-medium leading-[1.1] tracking-tight select-none pb-1"
								style={{
									background:
										"linear-gradient(89.61deg, #7B09F8 0.34%, #C72992 29.24%, #F3464B 47.26%, #FBA18B 60.8%, rgba(251, 161, 139, 0.96) 72.11%)",
									WebkitBackgroundClip: "text",
									backgroundClip: "text",
									// Patch with multiple shadows to cover any magenta bleed
									textShadow: "0 0 0.5px #f5f5f5, 0 0 0.2px #f5f5f5",
									WebkitTextFillColor: "#f5f5f5",
									color: "#f5f5f5",
								}}
							>
								{text}
							</h2>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default TextRevealSection;
