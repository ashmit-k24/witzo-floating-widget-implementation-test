"use client";
import FadeInUp from "@/components/Animations/FadeInUp";
import React, { useRef, useEffect, useState } from "react";
import CountUp from "react-countup";

// Type definitions
interface CardItem {
	/** Raw display value, e.g. "98%" or "1 s >" */
	value: string;
	/** Label below the counter */
	label: string;
}

export interface BuiltToPerformContentType {
	heading: string;
	cards: CardItem[];
}

export interface BuiltToPerformProps {
	data: BuiltToPerformContentType;
}

const parseValue = (val: string): { num: number; suffix: string } => {
	const match = val.match(/^(\d+(?:\.\d+)?)(.*)$/);
	if (match) {
		return { num: parseFloat(match[1]), suffix: match[2] };
	}
	return { num: 0, suffix: val };
};

const BuiltToPerform: React.FC<BuiltToPerformProps> = ({ data }) => {
	const { heading, cards } = data;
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
		<section className="BuiltToPerform bg-VariantBlack relative overflow-hidden">
			<div className="container">
				<FadeInUp delay={0.3}>
					<h2 className="text-center section-title-h2 text-white" dangerouslySetInnerHTML={{ __html: heading || "" }} />
				</FadeInUp>

				{/* Cards grid */}
				<div ref={statsRef} className="flex justify-center gap-6 mt-10 md:mt-20 xl:flex-nowrap flex-wrap">
					{cards.map((item, index) => {
						const { num, suffix } = parseValue(item.value);
						return (
							<FadeInUp key={`${item.label}-${index}`} delay={0.4 + index * 0.1}>
								<div
									key={index}
									className="card p-1 rounded-[50%] w-[180px] text-center md:w-[200px] xl:w-[230px] h-[180px] md:h-[200px] xl:h-[230px] flex flex-col justify-center border border-[#8F8F8F] items-center"
								>
									<h3 className="text-[34px] lg:text-[40px] xl:text-[42px] font-normal  leading-[110%] tracking-[-0.03em] text-transparent bg-clip-text bg-[linear-gradient(292.01deg,#F9DAC3_3.52%,#FE4D3A_25.14%,#BD23A1_46.34%,#7908FB_69.99%,#471791_88.35%)]">
										{hasCounted && num > 0 ? <CountUp start={0} end={num} suffix={suffix} duration={2} /> : item.value}{" "}
										<br />
										<p
											className="text-white/80 mt-2 md:mt-5 px-4 leading-[130%] text-center text-base md:text-[18px] font-medium tracking-[-0.01em]"
											dangerouslySetInnerHTML={{ __html: item.label }}
										/>
									</h3>
								</div>
							</FadeInUp>
						);
					})}
				</div>
			</div>

			{/* Background Glows */}
			<div className="absolute -top-14 -z-10 -left-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-50"></div>
			<div className="absolute -top-14 -z-10 -right-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-40"></div>
		</section>
	);
};

export default BuiltToPerform;
