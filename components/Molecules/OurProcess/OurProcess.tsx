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
		small_heading: string;
		heading: string;
		data: OurProcessStep[];
	};
}

const OurProcess: React.FC<OurProcessProps> = ({ data }) => {
	const [activeStep, setActiveStep] = useState<number>(0);
	const [isZooming, setIsZooming] = useState<boolean>(false);

	const swiperRef = useRef<SwiperRef | null>(null);
	const { small_heading, heading, data: steps } = data;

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
		<section className="OurProcess sec-padding">
			<div className="container mx-auto px-4">
				<p className="text-base font-semibold uppercase bg-clip-text text-transparent bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]">
					{small_heading || ""}
				</p>

				<h2 className="mt-3 section-title-h2" dangerouslySetInnerHTML={{ __html: heading || "" }} />

				<div className="grid lg:grid-cols-2 gap-12 items-start mt-10 lg:mt-20">
					{/* Steps List */}
					<div className="space-y-2">
						{steps.map((step, index) => (
							<div
								key={step.id}
								onClick={() => handleStepClick(index)}
								className={`px-6 py-4 rounded-xl cursor-pointer border transition-all duration-300 ${
									activeStep === index ? "bg-white border-[#E4E4E7] transform scale-105" : "border-transparent"
								}`}
							>
								<div className="flex items-start gap-[10px]">
									<div className="flex-1">
										<div className="flex gap-4 items-start lg:items-center mb-2">
											<span
												className={`text-[20px] md:text-2xl mt-0.5 transition-colors duration-300 ${
													activeStep === index
														? "bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)] bg-clip-text text-transparent font-medium"
														: "text-gray-400 font-normal"
												}`}
											>
												{step.step}
											</span>
											<h3
												className={`text-[20px] md:text-[24px] font-nunito transition-colors duration-300 ${
													activeStep === index ? "text-midnightBlue font-medium" : "text-content-body-text font-normal"
												}`}
											>
												{step.title}
											</h3>
										</div>
										<div className="w-full md:w-[91%] ml-auto">
											{activeStep === index && (
												<>
													<p className="text-base leading-relaxed text-[#71717A]">{step.description}</p>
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
		</section>
	);
};

export default OurProcess;
