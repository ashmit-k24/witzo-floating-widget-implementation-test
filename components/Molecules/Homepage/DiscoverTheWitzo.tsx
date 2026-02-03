"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";

const TAB_CONTENT = [
	{ label: "Dashboard", image: IMAGE_URLS.DISCOVER_THE_WITZO_SCRNSHOT1 },
	{ label: "Sessions", image: IMAGE_URLS.DISCOVER_THE_WITZO_SCRNSHOT1 },
	{ label: "Leads", image: IMAGE_URLS.DISCOVER_THE_WITZO_SCRNSHOT1 },
	{ label: "Credits", image: IMAGE_URLS.DISCOVER_THE_WITZO_SCRNSHOT1 },
	{ label: "Widgets", image: IMAGE_URLS.DISCOVER_THE_WITZO_SCRNSHOT1 },
];

const FADE_DURATION = 300;

const DiscoverTheWitzo = () => {
	const [active, setActive] = useState(4);
	const [visibleIndex, setVisibleIndex] = useState(active);
	const [isFading, setIsFading] = useState(false);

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
		<section className="DiscoverTheWitzo bg-white sec-padding relative">
			<div className="container">
				{/* HEADER */}
				<div className="text-content max-w-[700px] mx-auto text-center">
					<h2 className="section-title-h2">Discover the Witzo Platform</h2>
					<p className="max-w-[500px] mx-auto">
						gives you all the tools you need to train your perfect AI agent and connect it to your systems.
					</p>
				</div>

				{/* IMAGE + FLOATING TABS */}
				<div className="slider-section mt-20 relative">
					{/* TABS */}
					<div className="absolute -top-10 left-1/2 -translate-x-1/2 z-40">
						<div
							ref={containerRef}
							className="
                                relative inline-flex items-center gap-3
                                p-3 rounded-[6px]
                                bg-white backdrop-blur-md
                            "
						>
							{/* ACTIVE PILL */}
							<span
								className="
                                    absolute top-0 left-0 rounded-[6px] bg-black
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
