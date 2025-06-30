"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import TrustedBy from "./TrustedBy";

export default function Benefits() {
	const containerRef = useRef<HTMLDivElement>(null);
	const imageWrapperRef = useRef<HTMLDivElement>(null);
	const svgRef = useRef<SVGSVGElement>(null);
	const [paths, setPaths] = useState<string[]>([]);

	useEffect(() => {
		const update = () => {
			const container = containerRef.current;
			const imgWrap = imageWrapperRef.current;
			const svgEl = svgRef.current;
			if (!container || !imgWrap || !svgEl) return;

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
		};

		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, []);

	return (
		<section
			className="sec-padding rounded-t-[60px] bg-cover bg-center relative"
			style={{ backgroundImage: "url('/assets/Benefits-bg.webp')" }}
		>
			<div ref={containerRef} className="container relative max-w-[1279px] mx-auto">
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
								<animate attributeName="opacity" values="0.3;1;0.3" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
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

							{/* Invisible path for motion */}
							<path id={`path-${i}`} d={d} fill="none" stroke="none" opacity="0" />
						</g>
					))}
				</svg>

				<h2 className="section-title-h2 text-center text-white">
					Benefits of Our AI Agent <br /> Development Services for Your Business
				</h2>

				<div className="flex justify-between items-center mt-20">
					{/* Left pills */}
					<div className="left-sec flex flex-col items-end gap-y-[80px]">
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Smarter Business Decisions.</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl mr-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>1 AI Agent = 6 Roles</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl mr-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Goodbye to Repetitive Work.</p>
						</div>
						<div
							data-side="left"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Personalized Customer Experience.</p>
						</div>
					</div>

					{/* Center image */}
					<div ref={imageWrapperRef} className="center_image relative z-50 h-[230px] w-[230px] ">
						<Image
							src={IMAGE_URLS.BENEFIT_IMAGE}
							width={500}
							height={500}
							className="
                                h-[230px]
                                w-[230px]
                                object-contain
                                transition
                                animated-drop-shadow
                            "
							alt="Benefit"
						/>
						<div className="eye eye--left absolute top-1/2 left-[43%]" />
						<div className="eye eye--right absolute top-1/2 left-[53%]" />
					</div>

					{/* Right pills */}
					<div className="right-sec flex flex-col gap-y-[80px]">
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Increase Operational Efficiency</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl ml-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Reduce Labour Costs</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl ml-[33px] text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Provide 24/7 Customer Support.</p>
						</div>
						<div
							data-side="right"
							className="pills w-fit text-sm md:text-sm lg:text-lg xl:text-xl text-white rounded-full backdrop-blur-[28px] bg-[#6E6E6E1A] border border-white/20 py-[13px] px-[25px]"
						>
							<p>Personalized Customer Experience.</p>
						</div>
					</div>
				</div>
			</div>

			<TrustedBy />
		</section>
	);
}
