"use client";
import React, { useRef, useEffect, useState } from "react";
import CountUp from "react-countup";
import WhatAreAiAgent from "./WhatAreAiAgent";

// Stats entries with numeric values and suffixes
const stats = [
	{ value: 10, suffix: "x", description: "faster task automation" },
	{ value: 68, suffix: "%", description: "boost in customer satisfaction" },
	{ value: 70, suffix: "%", description: "reduction in operational costs" },
];

export default function WhoWeAre() {
	const sectionRef = useRef<HTMLDivElement | null>(null);
	const statsRef = useRef<HTMLDivElement | null>(null);
	const lineRefs = useRef<HTMLDivElement[]>([]);

	const [hasCounted, setHasCounted] = useState(false);

	// Animate clip lines when section enters view
	useEffect(() => {
		if (!sectionRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					lineRefs.current.forEach((el) => el?.classList.add("animate-clip"));
					observer.disconnect();
				}
			},
			{ threshold: 0.5 },
		);
		observer.observe(sectionRef.current);
		return () => observer.disconnect();
	}, []);

	// Trigger count-up when stats section enters view
	useEffect(() => {
		if (!statsRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setHasCounted(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.5 },
		);
		observer.observe(statsRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section
			ref={sectionRef}
			className="sec-padding bg-cover bg-center Boost_Productivity"
			style={{ backgroundImage: "url('/assets/who-we-are.webp')" }}
		>
			<div className="container">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="section-title-h2 text-white">
						Boost Productivity, Drive Growth & Cut Costs With Our AI Agents
					</h2>
				</div>

				{/* Stats grid: observe via statsRef */}
				<div
					ref={statsRef}
					className="mt-10 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-9 xl:gap-8 text-center"
				>
					{stats.map((stat, idx) => (
						<div key={idx}>
							<h3
								className="text-5xl flex flex-col  lg:block gap-4 md:gap-0 lg:text-6xl xl:text-7xl  font-normal w-fit mx-auto uppercase bg-clip-text text-transparent"
								style={{
									backgroundImage:
										"linear-gradient(292.01deg, #F9DAC3 3.52%, #FE4D3A 25.14%, #BD23A1 46.34%, #7908FB 69.99%, #471791 88.35%)",
								}}
							>
								<span>
									{hasCounted ? (
										<CountUp start={0} end={stat.value} suffix={stat.suffix} duration={2} />
									) : (
										<>0{stat.suffix}</>
									)}
								</span>
								<br />
								<span className="text-base xl:text-lg font-medium  text-white">{stat.description}</span>
							</h3>
						</div>
					))}
				</div>
				<WhatAreAiAgent />
			</div>
		</section>
	);
}
