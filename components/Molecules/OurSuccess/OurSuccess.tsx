"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import AboutBanner from "@/components/Molecules/AboutBanner/AboutBanner";
import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

const stats = [
	{ value: 2000, suffix: "+", description: "Projects" },
	{ value: 25, suffix: "+", description: "Countries" },
];

export default function OurSuccess() {
	const statsRef = useRef<HTMLDivElement | null>(null);
	const [hasCounted, setHasCounted] = useState(false);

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
			className="bg-white sec-padding 
         bg-[url('/assets/glitch-bg.svg')] bg-center bg-repeat bg-contain"
		>
			<div className="container">
				<div className="flex md:max-w-[500px] mx-auto">
					<div className="w-[80px] md:w-[130px] flex items-center">
						<div className="w-full h-[1px] md:h-[2px] bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB]"></div>
						<div className="w-3 h-3 bg-midnightBlue rounded-full flex-shrink-0"></div>
					</div>

					{/* Central button */}
					<div className="mx-6">
						<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
							<button className="bg-white text-midnightBlue hover:text-white px-4 md:px-8 py-[6px] md:py-[10px] rounded-full font-normal text-[14px] md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
								Our Success
							</button>
						</div>
					</div>

					{/* Right decorative line */}
					<div className="w-[80px] md:w-[130px] flex items-center">
						<div className="w-3 h-3 bg-midnightBlue rounded-full flex-shrink-0"></div>
						<div className="w-full h-[1px] md:h-[2px] bg-gradient-to-l from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB]"></div>
					</div>
				</div>

				<div ref={statsRef} className="mt-20 flex justify-center gap-14 xl:gap-24 text-center">
					{stats.map((stat, idx) => (
						<div key={idx}>
							<h3
								className="text-5xl lg:text-6xl xl:text-7xl font-normal w-fit mx-auto uppercase bg-clip-text text-transparent"
								style={{
									backgroundImage:
										"linear-gradient(292.01deg, #F9DAC3 3.52%, #FE4D3A 25.14%, #BD23A1 46.34%, #7908FB 69.99%, #471791 88.35%)",
								}}
							>
								{hasCounted ? (
									<CountUp start={0} end={stat.value} suffix={stat.suffix} duration={2} />
								) : (
									<>0{stat.suffix}</>
								)}
							</h3>
							<p
								className="mt-2 text-base xl:text-xl font-medium text-midnightBlue
                                "
							>
								{stat.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
