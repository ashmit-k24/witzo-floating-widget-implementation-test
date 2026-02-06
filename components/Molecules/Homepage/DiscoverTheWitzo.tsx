"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import ShinyText from "@/components/ShinyText";
import { useMediaQuery } from "react-responsive";

const TAB_CONTENT = [
	{ label: "Dashboard", image: IMAGE_URLS.DASHBOARD_DTW },
	{ label: "Sessions", image: IMAGE_URLS.SESSIONS_DTW },
	{ label: "Leads", image: IMAGE_URLS.LEADS_DTW },
	{ label: "Credits", image: IMAGE_URLS.CREDITS_DTW },
	{ label: "Widgets", image: IMAGE_URLS.WIDGETS_DTW },
];

const FADE_DURATION = 300;

const DiscoverTheWitzo = () => {
	const [active, setActive] = useState(0);
	const [visibleIndex, setVisibleIndex] = useState(active);
	const [isFading, setIsFading] = useState(false);
	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

	const containerRef = useRef<HTMLDivElement>(null);
	const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

	const [pillStyle, setPillStyle] = useState({
		width: 0,
		height: 0,
		left: 0,
		top: 0,
	});

	/* ---------- PILL POSITION (JS ONLY) ---------- */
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

	/* ---------- IMAGE FADE ---------- */
	useEffect(() => {
		if (active === visibleIndex) return;

		setIsFading(true);

		const t = setTimeout(() => {
			setVisibleIndex(active);
			setIsFading(false);
		}, FADE_DURATION);

		return () => clearTimeout(t);
	}, [active, visibleIndex]);

	return (
		<section className="DiscoverTheWitzo bg-white sec-padding relative overflow-hidden">
			<div className="container">
				{/* HEADER */}
				<div className="text-co	ntent max-w-[700px] mx-auto text-center">
					<h2 className="section-title-h2 font-[700]">
						<ShinyText
							text="Discover the Witzo Platform"
							direction="right"
							speed={2.2}
							spread={120}
							yoyo={false}
							pauseOnHover={false}
							color="#202020"
							shineColor="#8F8F8F"
							className="shiny-inline"
						/>
					</h2>

					<p className="max-w-[500px] mx-auto">
						gives you all the tools you need to train your perfect AI agent and connect it to your systems.
					</p>
				</div>

				{/* IMAGE + FLOATING TABS */}
				<div className="slider-section  mt-[350px] md:mt-20 relative">
					{/* TABS */}

					{isMobile && (
						<div className="absolute -top-[300px] md:top-4 left-1/2 -translate-x-1/2 z-40 w-full md:w-[90%]">
							<div
								ref={containerRef}
								className="
				relative
				flex flex-col
				gap-2
				p-2
				rounded-[8px]
				bg-white backdrop-blur-md
				shadow-lg
			"
							>
								{/* ACTIVE PILL */}
								<span
									className="
					absolute rounded-[6px] bg-black
					transition-all duration-300
					ease-[cubic-bezier(0.4,0,0.2,1)]
				"
									style={{
										width: pillStyle.width,
										height: pillStyle.height,
										left: pillStyle.left,
										top: pillStyle.top,
									}}
								/>

								{TAB_CONTENT.map((tab, index) => (
									<Button
										key={tab.label}
										ref={(el) => {
											buttonRefs.current[index] = el;
										}}
										onClick={() => setActive(index)}
										className={`
						relative z-10 rounded-[6px]
						w-full
						px-4 py-3
						text-sm
						bg-transparent
						transition-colors duration-200
						${active === index ? "text-white" : "text-black"}
					`}
									>
										{tab.label}
									</Button>
								))}
							</div>
						</div>
					)}

					{!isMobile && (
						<div className="absolute -top-10 left-1/2 -translate-x-1/2 z-40">
							<div
								ref={containerRef}
								className="
    relative
    inline-flex
   flex-row      
    items-stretch md:items-center
    gap-2 md:gap-3
    p-2 md:p-3
    rounded-[6px]
    bg-white backdrop-blur-md
  "
							>
								{/* ACTIVE PILL */}
								<span
									className="
                                    absolute top-0 left-0 rounded-[6px] bg-black
                                    transition-all duration-300
                                    ease-[cubic-bezier(0.4,0,0.2,1)]"
									style={{
										width: pillStyle.width,
										height: pillStyle.height,
										left: pillStyle.left,
										top: pillStyle.top,
									}}
								/>

								{TAB_CONTENT.map((tab, index) => (
									<Button
										key={tab.label}
										ref={(el) => {
											buttonRefs.current[index] = el;
										}}
										onClick={() => setActive(index)}
										className={`
                                        relative z-10 rounded-[6px]
                                        px-11 py-4 bg-transparent
                                        hover:bg-black/10 transition-colors duration-200
                                        ${active === index ? "text-white" : "text-black hover:text-black"}
                                    `}
									>
										{tab.label}
									</Button>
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

					{/* INNER IMAGE (FADE) */}
					<div className="inner-img absolute top-[15%] w-[88%] left-1/2 -translate-x-1/2 z-30">
						<Image
							src={TAB_CONTENT[visibleIndex].image}
							alt={TAB_CONTENT[visibleIndex].label}
							width={1200}
							height={1200}
							priority
							className={`
                                w-full h-auto rounded-xl
                                transition-opacity duration-[${FADE_DURATION}ms]
                                ${isFading ? "opacity-0" : "opacity-100"}
                            `}
						/>
					</div>
				</div>
			</div>
			{/* right side gradient */}

			<div
				className="
					absolute
					top-[7%] right-[-3%]
					w-[240px] md:w-[317px]
					h-[337px]
					rotate-[130deg]
					opacity-[0.4]
					blur-[153.6px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			/>

			{/* LEFT GRADIENT */}
			<div
				className="
					absolute
					top-[30%] left-[-3%]
					w-[417px]
					h-[237px]
					rotate-[130deg]
					opacity-[0.4]
					blur-[120px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			/>
		</section>
	);
};

export default DiscoverTheWitzo;
