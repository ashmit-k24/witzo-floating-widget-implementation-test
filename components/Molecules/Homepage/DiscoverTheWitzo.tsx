"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import ShinyText from "@/components/ShinyText";
import { useMediaQuery } from "react-responsive";
import { cn } from "@/lib/utils";

const TAB_CONTENT = [
	{ label: "Dashboard", image: IMAGE_URLS.DASHBOARD_IMG },
	{ label: "Sessions", image: IMAGE_URLS.SESSIONS_IMG },
	{ label: "Leads", image: IMAGE_URLS.LEADS_IMG },
	{ label: "Credits", image: IMAGE_URLS.CREDITS_IMG },
	{ label: "Widgets", image: IMAGE_URLS.WIDGETS_IMG },
];

const FADE_DURATION = 500;

const DiscoverTheWitzo = () => {
	const [active, setActive] = useState(0);
	const [isTransitioning, setIsTransitioning] = useState(false);

	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

	const containerRef = useRef<HTMLDivElement>(null);
	const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

	const [pillStyle, setPillStyle] = useState({
		width: 0,
		height: 0,
		left: 0,
		top: 0,
	});

	/* ---------- TAB CLICK ---------- */
	const handleTabClick = (index: number) => {
		if (index === active || isTransitioning) return;

		setIsTransitioning(true);

		setTimeout(() => {
			setActive(index);
			setIsTransitioning(false);
		}, FADE_DURATION / 2);
	};

	/* ---------- PILL POSITION ---------- */
	useEffect(() => {
		const activeBtn = buttonRefs.current[active];
		const container = containerRef.current;

		if (!activeBtn || !container) return;

		const btnRect = activeBtn.getBoundingClientRect();
		const containerRect = container.getBoundingClientRect();

		setPillStyle({
			width: btnRect.width,
			height: btnRect.height,
			left: btnRect.left - containerRect.left,
			top: btnRect.top - containerRect.top,
		});
	}, [active]);

	return (
		<section className="DiscoverTheWitzo bg-white sec-padding relative overflow-hidden">
			<div className="container">
				{/* HEADER */}
				<div className="max-w-[700px] mx-auto text-center">
					<h2 className="section-title-h2 font-bold">
						<ShinyText
							text="Discover the Witzo Platform"
							direction="right"
							speed={2.2}
							spread={120}
							yoyo={false}
							pauseOnHover={false}
							color="#202020"
							shineColor="#8F8F8F"
						/>
					</h2>

					<p className="max-w-[500px] mx-auto">
						gives you all the tools you need to train your perfect AI agent and connect it to your systems.
					</p>
				</div>

				{/* IMAGE + TABS */}
				<div className="slider-section mt-[350px] md:mt-20 relative">
					{/* MOBILE TABS */}
					{isMobile && (
						<div className="absolute -top-[300px] left-1/2 -translate-x-1/2 z-40 w-full">
							<div ref={containerRef} className="relative flex flex-col gap-2 p-2 rounded-[8px] bg-white shadow-lg">
								<span
									className="absolute rounded-[6px] bg-black transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
									style={pillStyle}
								/>

								{TAB_CONTENT.map((tab, index) => (
									<button
										key={tab.label}
										ref={(el) => {
											buttonRefs.current[index] = el;
										}}
										onClick={() => handleTabClick(index)}
										className={cn(
											buttonVariants({ variant: "ghost" }),
											"relative z-10 w-full px-4 py-3 rounded-[6px] bg-transparent",
											active === index ? "text-white" : "text-black",
										)}
									>
										{tab.label}
									</button>
								))}
							</div>
						</div>
					)}

					{/* DESKTOP TABS */}
					{!isMobile && (
						<div className="absolute -top-10 left-1/2 -translate-x-1/2 z-40">
							<div ref={containerRef} className="relative inline-flex gap-3 p-3 rounded-[6px] bg-white">
								<span
									className="absolute rounded-[6px] bg-black transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
									style={pillStyle}
								/>

								{TAB_CONTENT.map((tab, index) => (
									<button
										key={tab.label}
										ref={(el) => {
											buttonRefs.current[index] = el;
										}}
										onClick={() => handleTabClick(index)}
										className={cn(
											buttonVariants({ variant: "ghost" }),
											"relative z-10 px-11 py-4 bg-transparent",
											active === index ? "text-white" : "text-black hover:bg-black/10",
										)}
									>
										{tab.label}
									</button>
								))}
							</div>
						</div>
					)}

					{/* OUTER IMAGE */}
					<div className="outer-bg-img">
						<Image
							src={IMAGE_URLS.DISCOVER_THE_WITZO}
							alt="Discover The Witzo"
							width={1600}
							height={1600}
							className="w-full h-auto rounded-xl"
							priority
						/>
					</div>

					{/* INNER IMAGE (SIMPLE FADE) */}
					<div className="inner-img absolute top-[15%] w-[88%] left-1/2 -translate-x-1/2 z-30">
						<Image
							src={TAB_CONTENT[active].image}
							alt={TAB_CONTENT[active].label}
							width={1200}
							height={1200}
							priority
							className={`
                w-full h-auto rounded-xl
                transition-opacity duration-[${FADE_DURATION}ms] ease-in-out
                ${isTransitioning ? "opacity-0" : "opacity-100"}
              `}
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default DiscoverTheWitzo;
