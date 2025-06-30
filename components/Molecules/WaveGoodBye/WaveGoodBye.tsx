"use client";
import React, { useRef, useEffect } from "react";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay } from "swiper/modules";

export default function WaveGoodBye() {
	const items = [
		"Missed deadlines",
		"Disorganized workflows",
		"Unnecessary complexity",
		"Slow progress",
		"Wasted time",
	];

	const sectionRef = useRef<HTMLElement | null>(null);
	const arrowRef = useRef<HTMLDivElement | null>(null);

	// Trigger arrow reveal when section enters viewport
	useEffect(() => {
		if (!sectionRef.current || !arrowRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					arrowRef.current?.classList.add("animate-clip");
					observer.disconnect();
				}
			},
			{ threshold: 0.5 },
		);
		observer.observe(sectionRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section ref={sectionRef} className="sec-padding bg-midnightBlue wave_goodbye">
			<div className="container">
				<div className="flex flex-col lg:flex-row">
					{/* Left: Hand + Bot + Arrow */}
					<div className="w-full lg:w-1/2 pr-0 lg:pr-10 mb-8 lg:mb-0">
						<div className="flex relative ml-[18%] items-end justify-between">
							<div className="flex items-center">
								<div className="hand-wrapper">
									<Image src={IMAGE_URLS.HAND} height={44} width={44} alt="waving hand" className="h-[56px] w-[56px]" />
								</div>
								<Image src={IMAGE_URLS.GOODBYE_BOT} height={146} width={160} alt="goodbye bot" className="ml-2" />
							</div>
							<div ref={arrowRef} className="absolute -right-8 -bottom-8 arrow-wrapper">
								<Image src={IMAGE_URLS.ARROW_VECTOR} height={104} width={114} alt="arrow vector" />
							</div>
						</div>
						<h2 className="section-title-h2 text-white text-end mt-6">Wave goodbye to</h2>
					</div>

					{/* Right: Vertical ticker */}
					<div className="w-full lg:w-1/2 vertical_slide mt-1.5 rounded-lg overflow-hidden">
						<Swiper
							direction="vertical"
							slidesPerView={5}
							centeredSlides={true}
							loop={true}
							autoplay={{
								delay: 2000,
								disableOnInteraction: false,
							}}
							speed={600}
							modules={[Autoplay]}
							className="h-[400px] mySwiper"
						>
							{[...items, ...items].map((text, idx) => (
								<SwiperSlide key={idx} className="flex items-center justify-center">
									<p className="section-title-h2 text-white px-4 py-2 rounded-md">{text}</p>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</div>
			</div>
		</section>
	);
}
