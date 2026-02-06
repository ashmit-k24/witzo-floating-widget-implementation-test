"use client";
import React, { useRef, useState, useEffect } from "react";
import Lottie from "react-lottie-player";
import lottieJson from "../../../public/assets/json/Benefits.json";
import ShinyText from "@/components/ShinyText";

export default function Benefits() {
	const containerRef = useRef<HTMLDivElement>(null);
	const imageWrapperRef = useRef<HTMLDivElement>(null);
	const svgRef = useRef<SVGSVGElement>(null);
	const mobileSvgRef = useRef<SVGSVGElement>(null);
	const [paths, setPaths] = useState<string[]>([]);
	const [mobilePaths, setMobilePaths] = useState<string[]>([]);

	useEffect(() => {
		const update = () => {
			const container = containerRef.current;
			const imgWrap = imageWrapperRef.current;
			const svgEl = svgRef.current;
			const mobileSvgEl = mobileSvgRef.current;
			if (!container || !imgWrap) return;

			// Desktop curved lines logic
			if (svgEl) {
				const svgRect = svgEl.getBoundingClientRect();
				const ir = imgWrap.getBoundingClientRect();
				const endX = ir.left + ir.width / 2 - svgRect.left;
				const endY = ir.top + ir.height / 2 - svgRect.top;

				const newPaths: string[] = [];
				["left", "right"].forEach((side) => {
					const pills = container.querySelectorAll<HTMLDivElement>(`[data-side='${side}']`);
					pills.forEach((pill) => {
						const pr = pill.getBoundingClientRect();
						const startX = (side === "left" ? pr.right : pr.left) - svgRect.left;
						const startY = pr.top + pr.height / 2 - svgRect.top;

						// dynamic bulge: half the horizontal gap, capped
						const dx = Math.abs(endX - startX);
						const bulge = Math.max(0, Math.min(300, dx * 0.7));

						// curves control points
						const cp1X = side === "left" ? startX + bulge : startX - bulge;
						const cp2X = side === "left" ? endX - bulge : endX + bulge;

						const d = `M ${startX},${startY} C ${cp1X},${startY} ${cp2X},${endY} ${endX},${endY}`;
						newPaths.push(d);
					});
				});

				setPaths(newPaths);
			}

			// Mobile beam lines logic - connecting all pills to center
			if (mobileSvgEl) {
				const mobileSvgRect = mobileSvgEl.getBoundingClientRect();
				const ir = imgWrap.getBoundingClientRect();

				// Get the center point of the image
				const centerX = ir.left + ir.width / 2 - mobileSvgRect.left;
				const centerY = ir.top + ir.height / 2 - mobileSvgRect.top;

				const newMobilePaths: string[] = [];

				// Get all pills (both left and right sides)
				const allPills = container.querySelectorAll<HTMLDivElement>("[data-side]");
				allPills.forEach((pill) => {
					const pr = pill.getBoundingClientRect();
					const startX = pr.left + pr.width / 2 - mobileSvgRect.left; // Center of pill
					const startY = pr.top + pr.height / 2 - mobileSvgRect.top;

					// Create straight line from pill to center image
					const straightLine = `M ${startX},${startY} L ${centerX},${centerY}`;
					newMobilePaths.push(straightLine);
				});

				setMobilePaths(newMobilePaths);
			}
		};

		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, []);

	return (
		<section
			data-nav-theme="dark"
			className="sec-padding bg-cover bg-center relative bg-[#07030A]"
			style={{ backgroundImage: "url('/assets/benefits-of-our-agent.webp')" }}
		>
			<div ref={containerRef} className="container relative max-w-[1279px] mx-auto">
				{/* Desktop SVG with curved lines */}
				<div className="hidden md:block">
					<svg ref={svgRef} className="absolute inset-0 pointer-events-none" width="100%" height="100%">
						{paths.map((d, i) => (
							<g key={i}>
								<defs>
									<linearGradient id={`baseGradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
										<stop offset="0%" stopColor="#F9DAC3" />
										<stop offset="25%" stopColor="#FE4D3A" />
										<stop offset="50%" stopColor="#BD23A1" />
										<stop offset="78%" stopColor="#FE4D3A" />
										<stop offset="100%" stopColor="#F9DAC3" />
									</linearGradient>
								</defs>
								<path d={d} stroke={`url(#baseGradient-${i})`} strokeWidth={1} fill="none" opacity="0.7" />

								<path d={d} stroke="url(#beamGradient)" strokeWidth={2} fill="none" filter="url(#glow)" opacity="0.8">
									<animate
										attributeName="opacity"
										values="0.3;1;0.3"
										dur={`${2 + i * 0.3}s`}
										repeatCount="indefinite"
									/>
								</path>

								{/* Static moving beam */}
								<path d={d} stroke="url(#movingBeam)" strokeWidth={3} fill="none" filter="url(#glow)" opacity="0.6" />

								{/* Traveling light beam */}
								<circle r="5" fill="url(#movingBeam)" filter="url(#glow)" opacity="0.9">
									<animateMotion dur={`${3 + i * 0.2}s`} repeatCount="indefinite" begin={`${i * 0.5}s`}>
										<mpath href={`#path-${i}`} />
									</animateMotion>
									<animate
										attributeName="opacity"
										values="0;1;1;0"
										dur={`${3 + i * 0.2}s`}
										repeatCount="indefinite"
										begin={`${i * 0.5}s`}
									/>
								</circle>

								{/* Smaller particle */}
								<circle r="4" fill="white" filter="url(#glow)" opacity="1">
									<animateMotion dur={`${2.5 + i * 0.15}s`} repeatCount="indefinite" begin={`${i * 0.3 + 1}s`}>
										<mpath href={`#path-${i}`} />
									</animateMotion>
									<animate
										attributeName="opacity"
										values="0;0.7;0.7;0"
										dur={`${2.5 + i * 0.15}s`}
										repeatCount="indefinite"
										begin={`${i * 0.3 + 1}s`}
									/>
								</circle>

								<path id={`path-${i}`} d={d} fill="none" stroke="none" opacity="0" />
							</g>
						))}
					</svg>
				</div>

				{/* Mobile SVG with lines connecting all pills to center */}
				<div className="block md:hidden">
					<svg ref={mobileSvgRef} className="absolute inset-0 pointer-events-none" width="100%" height="100%">
						<defs>
							<linearGradient id="mobileBeamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
								<stop offset="0%" stopColor="#F9DAC3" />
								<stop offset="25%" stopColor="#FE4D3A" />
								<stop offset="50%" stopColor="#BD23A1" />
								<stop offset="75%" stopColor="#FE4D3A" />
								<stop offset="100%" stopColor="#F9DAC3" />
							</linearGradient>
							<linearGradient id="mobileMovingBeam" x1="0%" y1="0%" x2="100%" y2="0%">
								<stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
								<stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
								<stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
							</linearGradient>
							<filter id="mobileGlow">
								<feGaussianBlur stdDeviation="2" result="coloredBlur" />
								<feMerge>
									<feMergeNode in="coloredBlur" />
									<feMergeNode in="SourceGraphic" />
								</feMerge>
							</filter>
						</defs>

						{mobilePaths.map((d, i) => (
							<g key={i}>
								{/* Base line */}
								<path d={d} stroke="url(#mobileBeamGradient)" strokeWidth={1} fill="none" opacity="1" />

								{/* Animated beam */}
								<path
									d={d}
									stroke="url(#mobileMovingBeam)"
									strokeWidth={1}
									fill="none"
									filter="url(#mobileGlow)"
									opacity="0.8"
								>
									<animate
										attributeName="opacity"
										values="0.3;1;0.3"
										dur={`${2 + i * 0.2}s`}
										repeatCount="indefinite"
										begin={`${i * 0.3}s`}
									/>
								</path>

								{/* Traveling light particles */}
								<circle r="3" fill="url(#mobileMovingBeam)" filter="url(#mobileGlow)" opacity="0.9">
									<animateMotion dur={`${2.5 + i * 0.15}s`} repeatCount="indefinite" begin={`${i * 0.4}s`}>
										<mpath href={`#mobilePath-${i}`} />
									</animateMotion>
									<animate
										attributeName="opacity"
										values="0;1;1;0"
										dur={`${2.5 + i * 0.15}s`}
										repeatCount="indefinite"
										begin={`${i * 0.4}s`}
									/>
								</circle>

								{/* Second particle with delay */}
								<circle r="2" fill="white" filter="url(#mobileGlow)" opacity="1">
									<animateMotion dur={`${2 + i * 0.1}s`} repeatCount="indefinite" begin={`${i * 0.2 + 1}s`}>
										<mpath href={`#mobilePath-${i}`} />
									</animateMotion>
									<animate
										attributeName="opacity"
										values="0;0.7;0.7;0"
										dur={`${2 + i * 0.1}s`}
										repeatCount="indefinite"
										begin={`${i * 0.2 + 1}s`}
									/>
								</circle>

								{/* Hidden path for motion */}
								<path id={`mobilePath-${i}`} d={d} fill="none" stroke="none" opacity="0" />
							</g>
						))}

						{/* Central pulsing effect */}
						{/* <circle r="8" fill="none" stroke="url(#mobileMovingBeam)" strokeWidth="1" opacity="0.6">
							<animate attributeName="r" values="8;15;8" dur="2s" repeatCount="indefinite" />
							<animate attributeName="opacity" values="0.6;0.2;0.6" dur="2s" repeatCount="indefinite" />
						</circle> */}
					</svg>
				</div>

				<h2 className="section-title-h2 text-center">
					<ShinyText
						text={`Benefits of our AI agent\n development services for your business`}
						direction="right"
						speed={2.2}
						spread={120}
						yoyo={false}
						pauseOnHover={false}
						color="#ffffff" // base text color (white)
						shineColor="#8F8F8F" // shimmer glow
						className="shiny-inline whitespace-pre-line text-center"
					/>
				</h2>

				<div className="flex justify-between flex-col md:flex-row items-center mt-10 md:mt-20">
					{/* Left pills */}
					<div className="left-sec flex flex-col items-center md:items-end gap-y-[20px] md:gap-y-[80px]">
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Smarter business decisions</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl md:mr-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">1 AI agent = 6 roles</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl md:mr-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Say goodbye to repetitive work</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Personalized customer experience</p>
						</div>
					</div>

					{/* Center image */}
					<div
						ref={imageWrapperRef}
						className="center_image relative z-50  h-[160px] md:h-[230px] w-[160px] md:w-[230px] "
					>
						<Lottie
							loop
							animationData={lottieJson}
							play
							className="
                               h-[160px] md:h-[230px] w-[160px] md:w-[230px]
                                object-contain
                                transition
                                animated-drop-shadow
                            "
						/>
					</div>

					{/* Right pills */}
					<div className="right-sec flex flex-col items-center md:items-end gap-y-[20px] md:gap-y-[80px]">
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Increase operational efficiency</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl md:ml-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Reduce labour costs</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl md:ml-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Provide 24/7 customer support</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-[12px] lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[9px] lg:py-[13px] px-4 lg:px-[25px]"
						>
							<p className="!mb-0">Reduce errors, improve accuracy</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
