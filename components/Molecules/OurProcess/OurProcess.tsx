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
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

const processSteps = [
	{
		id: 1,
		step: "01.",
		title: "Discovery & Requirements",
		description:
			"We begin by understanding your business needs, objectives, and specific requirements for the AI agent. This phase involves stakeholder interviews, workflow analysis, and defining success metrics.",
		image: IMAGE_URLS.DISCOVERY_REQUIREMENTS,
	},
	{
		id: 2,
		step: "02.",
		title: "Design & Prototyping",
		description:
			"Next, the UX and AI expert team at Witco designs a user-focused interface. This includes optimizing the AI agents so they can improve user interaction and experience.",
		image: IMAGE_URLS.DESIGN_PROTOTYPING,
	},
	{
		id: 3,
		step: "03.",
		title: "Model Development & Training",
		description:
			"Our AI engineers develop and train custom models tailored to your specific use case. We utilize advanced machine learning techniques and fine-tune models for optimal performance.",
		image: IMAGE_URLS.MODEL_DEVELOPMENT_TRAINING,
	},
	{
		id: 4,
		step: "04.",
		title: "Integration & Testing",
		description:
			"We integrate the AI agent into your existing systems and conduct comprehensive testing. This includes performance testing, security audits, and user acceptance testing.",
		image: IMAGE_URLS.INTEGRATION_TESTING,
	},
	{
		id: 5,
		step: "05.",
		title: "Deployment & Launch",
		description:
			"After thorough testing, we deploy the AI agent to your production environment. We ensure smooth rollout with minimal disruption to your operations.",
		image: IMAGE_URLS.DEPLOYMENT_LAUNCH,
	},
	{
		id: 6,
		step: "06.",
		title: "Ongoing Optimization",
		description:
			"Post-launch, we continuously monitor performance and optimize the AI agent based on real-world usage data and feedback to ensure sustained improvement.",
		image: IMAGE_URLS.ONGOING_OPTIMIZATION,
	},
];

export default function OurProcess() {
	const [activeStep, setActiveStep] = useState(0);
	const [isZooming, setIsZooming] = useState(false);

	const swiperRef = useRef<SwiperRef | null>(null);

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
		swiper.autoplay.stop();
		swiper.autoplay.start();
	};

	const handleSlideChange = (swiper: SwiperClass) => {
		setActiveStep(swiper.realIndex);
	};

	return (
		<section className="sec-padding bg-gray-50 relative">
			<div
				className="
					right-shape w-[217px] h-[237px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute right-[40%] md:right-20 -top-[0%] blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div
				className="
					right-shape w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-40 -bottom-[25%] blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div className="container mx-auto px-4">
				<p
					className="
                        text-base
                        font-semibold
                        bg-clip-text
                        uppercase
                        text-transparent
                        bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
                    "
				>
					Our Process
				</p>
				<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">Our AI Agent Development Process</h2>
				<div className="grid lg:grid-cols-2 gap-12 items-start mt-20">
					{/* Steps List */}
					<div className="space-y-2">
						{processSteps.map((step, index) => (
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
												className={`text-[20px] md:text-[24px] transition-colors duration-300 ${
													activeStep === index ? "text-midnightBlue font-medium" : "text-[#A0A0A0] font-normal"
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
							loop={true}
							autoplay={{ delay: 2000, disableOnInteraction: false }}
							onSlideChange={handleSlideChange}
							className="rounded-2xl overflow-hidden"
						>
							{processSteps.map((step, index) => (
								<SwiperSlide key={step.id}>
									<div className="relative p-10 flex justify-center">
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
}
