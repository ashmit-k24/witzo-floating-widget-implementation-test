"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TextRevealSection = () => {
	const sectionRef = useRef<HTMLDivElement>(null);
	const textRef = useRef<HTMLHeadingElement>(null);

	const text =
		"Simplicity, performance, and security, empowering you to navigate the digital world with confidence and agility.";

	useEffect(() => {
		gsap.registerPlugin(ScrollTrigger);

		if (!textRef.current || !sectionRef.current) return;

		const words = textRef.current.querySelectorAll(".word");
		gsap.set(words, {
			opacity: 0.7,
			filter: "blur(3px)",
			color: "rgba(255, 255, 255, 0.6)",
		});

		const tl = gsap.timeline({
			scrollTrigger: {
				id: "text-reveal-trigger",
				trigger: sectionRef.current,
				start: "top top",
				end: "+=100%",
				scrub: 1,
				pin: true,
				pinSpacing: true,
			},
		});

		tl.to(words, {
			opacity: 1,
			filter: "blur(0px)",
			color: "rgba(255, 255, 255, 1)",
			stagger: 0.1,
			ease: "none",
		});

		return () => {
			const trigger = ScrollTrigger.getById("text-reveal-trigger");
			if (trigger) trigger.kill();
		};
	}, []);

	return (
		<section
			ref={sectionRef}
			className="bg-VariantBlack min-h-screen flex items-center justify-center relative overflow-hidden"
		>
			<div className="lg:max-w-[60%] mx-auto px-4 md:px-6">
				<h2 ref={textRef} className="section-title-h2 font-medium !leading-[1.1] md:leading-[1.3] text-center">
					{text.split(" ").map((word, index) => (
						<span
							key={index}
							className="word inline-block mr-[0.3em] mb-2 text-white/20"
							style={{ filter: "blur(8px)" }}
						>
							{word}
						</span>
					))}
				</h2>
			</div>
		</section>
	);
};

export default TextRevealSection;
