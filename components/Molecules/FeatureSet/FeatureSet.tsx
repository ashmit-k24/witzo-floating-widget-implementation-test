"use client";

import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper as SwiperClass } from "swiper";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { NavigationOptions } from "swiper/types";

const featuresData = {
	heading: "Features That Set Our AI Chat Agents Apart",
	features: [
		{
			title: "Real-Time Confirmation Notifications",
			desc: "Send order notifications, payment confirmations, and real-time order updates through our AI chat agents. This helps in increasing communication and gaining customer trust.",
		},
		{
			title: "Personalized Product Recommendations",
			desc: "Our chatbot agents don’t just chat with your customers, but they are capable of understanding the customer's needs and recommending to them the right products or services they might be looking for.",
		},
		{
			title: "Smart Upselling & Cross-Selling",
			desc: "Analyze your customer behaviour on various channels and offer relevant upselling and cross-selling offers with our AI chat agents that help in increasing the overall order value.",
		},
		{
			title: "Lead Qualification & Routing",
			desc: "Automatically qualify leads and route them to the right team based on intent detection and business rules.",
		},
		{
			title: "Omnichannel Experience",
			desc: "Engage customers across WhatsApp, Instagram, and your website from a single AI engine.",
		},
		{
			title: "Multi-Language Support",
			desc: "Communicate with customers in their preferred language with AI-powered translation and response.",
		},
	],
};

const FeatureSet = () => {
	const prevRef = useRef<HTMLButtonElement>(null);
	const nextRef = useRef<HTMLButtonElement>(null);
	const [swiperInstance, setSwiperInstance] = useState<SwiperClass | null>(null);

	useEffect(() => {
		if (
			swiperInstance &&
			prevRef.current &&
			nextRef.current &&
			swiperInstance.params.navigation &&
			typeof swiperInstance.params.navigation === "object"
		) {
			(swiperInstance.params.navigation as NavigationOptions).prevEl = prevRef.current;
			(swiperInstance.params.navigation as NavigationOptions).nextEl = nextRef.current;
			swiperInstance.navigation.init();
			swiperInstance.navigation.update();
		}
	}, [swiperInstance]);

	return (
		<section className="FeatureSet sec-padding relative before:absolute before:inset-0 before:bg-[url('/assets/img/FeatureSet/FeatureSet-bg.webp')] before:bg-no-repeat before:bg-[length:100%_100%] before:z-[-1]">
			<div className="container">
				<div className="top-section flex gap-10 justify-between items-center">
					<h2 className="section-title-h2 text-white">{featuresData.heading}</h2>

					{/* Navigation buttons */}
					<div className="navigation-buttons hidden md:flex gap-[18px]">
						<button
							ref={prevRef}
							className="w-15 h-15 cursor-pointer flex justify-center items-center border border-white rounded-full z-10 transition-colors duration-300 ease-in-out"
						>
							<ArrowLeft color="white" className="hover:scale-110 duration-200" />
						</button>
						<button
							ref={nextRef}
							className="w-15 h-15 flex cursor-pointer justify-center items-center border border-white rounded-full z-10 transition-colors duration-300 ease-in-out"
						>
							<ArrowRight color="white" className="hover:scale-110 duration-200" />
						</button>
					</div>
				</div>

				<div className="card-container mt-15 p-10 bg-[#C5C5C51A] rounded-[14px] border border-white/20 backdrop-blur-[20px]">
					<Swiper
						spaceBetween={30}
						slidesPerView={1}
						pagination={{ clickable: true }}
						modules={[Pagination, Autoplay, Navigation]}
						speed={1000}
						autoplay
						loop
						onSwiper={setSwiperInstance}
						breakpoints={{
							768: { slidesPerView: 2, spaceBetween: 30 },
							1024: { slidesPerView: 4, spaceBetween: 40 },
						}}
						className="!pb-10 sm:!pb-20"
					>
						{featuresData.features.map((item, index) => (
							<SwiperSlide key={index}>
								<div className="card h-full">
									<h3 className="text-[24px] leading-[26px] font-semibold mb-5 text-transparent w-fit bg-clip-text bg-[linear-gradient(292.01deg,#F9DAC3_3.52%,#FE4D3A_25.14%,#BD23A1_46.34%,#7908FB_69.99%,#471791_88.35%)]">
										{item.title}
									</h3>
									<p className="font-[300] text-[16px] leading-[20px] text-white/90">{item.desc}</p>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		</section>
	);
};

export default FeatureSet;
