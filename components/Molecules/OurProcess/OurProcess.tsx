"use client";

import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import type { Swiper as SwiperClass } from "swiper/types";
import type { SwiperRef } from "swiper/react";
import Image from "next/image";
import ShinyText from "@/components/ShinyText";
import FadeInUp from "@/components/Animations/FadeInUp";

export interface OurProcessStep {
	id: string | number;
	step: string;
	title: string;
	description: string;
	image: string;
}

// Define props for the OurProcess component
export interface OurProcessProps {
	data: {
		small_heading?: string;
		heading: string;
		data: OurProcessStep[];
	};
}

const OurProcess: React.FC<OurProcessProps> = ({ data }) => {
	const [activeStep, setActiveStep] = useState<number>(0);
	const [isZooming, setIsZooming] = useState<boolean>(false);

	const swiperRef = useRef<SwiperRef | null>(null);
	const { heading, data: steps } = data;

	useEffect(() => {
		if (swiperRef.current) {
			setIsZooming(true);
			const timer = setTimeout(() => setIsZooming(false), 500);
			return () => clearTimeout(timer);
		}
	}, [activeStep]);

	const handleStepClick = (index: number) => {
		setActiveStep(index);
		const swiper = swiperRef.current?.swiper;
		if (!swiper) return;
		swiper.slideTo(index);
		swiper.slideToLoop(index);
		swiper.autoplay.stop();
		swiper.autoplay.start();
	};

	const handleSlideChange = (swiper: SwiperClass) => {
		setActiveStep(swiper.realIndex);
	};

	return (
		<section className="OurProcess sec-padding !pt-0 relative bg-VariantBlack overflow-hidden">
			<div className="container mx-auto px-4">
				<FadeInUp delay={0.3}>
					<h2 className="mt-3 section-title-h2 text-center">
						<ShinyText
							text={(heading || "").replace(/<br\s*\/?>/gi, "\n")}
							direction="right"
							speed={2.2}
							spread={120}
							yoyo={false}
							pauseOnHover={false}
							color="#ffffff"
							shineColor="#8F8F8F"
							className="shiny-inline whitespace-pre-line text-center"
						/>
					</h2>
				</FadeInUp>

				<div className="grid lg:grid-cols-2 gap-12 items-start mt-10 lg:mt-20">
					{/* Steps List */}
					<div className="space-y-2">
						{steps.map((step, index) => (
							<div
								key={step.id}
								onClick={() => handleStepClick(index)}
								className={`px-10 py-6 rounded-xl cursor-pointer border transition-all duration-300 ${
									activeStep === index ? "bg-white border-[#E4E4E7] transform md:scale-105 " : "border-transparent"
								}`}
							>
								<div className="flex items-start gap-[10px]">
									<div className="flex-1">
										<div className="flex gap-4 items-center mb-2">
											<h3
												className={`text-[20px] md:text-[24px] font-nunito transition-colors duration-300 ${
													activeStep === index ? "text-midnightBlue font-medium" : "text-white/80 font-normal"
												}`}
											>
												{step.title}
											</h3>
										</div>
										<div className="w-full">
											{activeStep === index && (
												<>
													<p className="text-base text-content-body-text">{step.description || ""}</p>
													<Image
														src={step.image}
														height={550}
														width={580}
														alt={step.title}
														className={`w-full block lg:hidden h-full mt-4 object-cover rounded-[24px] transition-transform duration-400 ${
															isZooming && activeStep === index ? "scale-95" : "scale-100"
														}`}
													/>
												</>
											)}
										</div>
									</div>
								</div>
							</div>
						))}
					</div>

					<div className="relative hidden lg:block">
						<Swiper
							ref={swiperRef}
							modules={[Navigation, Pagination, Autoplay, EffectFade]}
							effect="fade"
							fadeEffect={{ crossFade: true }}
							slidesPerView={1}
							loop
							autoplay={{ delay: 2000, disableOnInteraction: false }}
							onSlideChange={handleSlideChange}
							className="rounded-2xl overflow-hidden"
						>
							{steps.map((step, index) => (
								<SwiperSlide key={step.id}>
									<div className="relative px-10 flex justify-center">
										<Image
											src={step.image}
											height={550}
											width={580}
											alt={step.title}
											className={`w-full h-full object-cover rounded-[24px] transition-transform duration-400 ${
												isZooming && activeStep === index ? "scale-95" : "scale-100"
											}`}
										/>
									</div>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>
			</div>

			{/*bottom right side gradient */}

			{/* <div
				className="
					absolute
					bottom-[200px] right-[-3%]
					w-[240px] md:w-[317px]
					h-[337px]
					rotate-[130deg]
					opacity-[0.4]
					blur-[153.6px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]

				"
			/> */}

			{/* LEFT GRADIENT */}
			{/* <div
				className="
					absolute
					top-[-5%] left-[-3%]
					w-[367px]
					h-[147px]
					rotate-[130deg]
					opacity-[0.4]
					blur-[100px]
					-z-0
					bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]

				"
			/> */}
		</section>
	);
};

export default OurProcess;
