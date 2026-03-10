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
import FadeInUp from "@/components/Animations/FadeInUp";

interface FeatureItem {
	title: string;
	desc: string;
}

interface FeatureSetProps {
	data: {
		heading: string;
		features: FeatureItem[];
	};
}

const FeatureSet: React.FC<FeatureSetProps> = ({ data }) => {
	const { heading, features } = data;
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
		<section className="FeatureSet sec-padding  relative bg-VariantBlack" id="FeatureSet">
			<div className="container">
				<div className="top-section flex gap-10 justify-between items-center">
					<FadeInUp delay={0.3}>
						<h2 className="section-title-h2 text-white max-w-[800px]">{heading || ""}</h2>
					</FadeInUp>

					{/* Navigation buttons */}
					<div className="navigation-buttons hidden md:flex gap-[18px]">
						<button
							ref={prevRef}
							className="w-15 h-15 cursor-pointer flex justify-center items-center border border-white hover:bg-midnightBlue hover:border-midnightBlue rounded-full z-10 transition-colors duration-300 ease-in-out"
						>
							<ArrowLeft color="white" className="hover:scale-110 duration-200" />
						</button>
						<button
							ref={nextRef}
							className="w-15 h-15 flex cursor-pointer justify-center items-center border border-white hover:bg-midnightBlue hover:border-midnightBlue rounded-full z-10 transition-colors duration-300 ease-in-out"
						>
							<ArrowRight color="white" className="hover:scale-110 duration-200" />
						</button>
					</div>
				</div>

				<FadeInUp delay={0.4}>
					<div className="card-container mt-8 md:mt-15 p-6 md:p-10 bg-[#C5C5C51A] rounded-[14px] border border-white/20 backdrop-blur-[20px]">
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
								0: { slidesPerView: 1 },
								640: { slidesPerView: 2 },
								1024: { slidesPerView: 3, pagination: false },
								1280: { slidesPerView: 4, pagination: false },
							}}
							className="!pb-10 sm:!pb-0"
						>
							{features.map((item, index) => (
								<SwiperSlide key={index}>
									<div className="card h-full">
										<h3
											className="text-[20px] leading-[26px] font-semibold mb-2 md:h-[50px] text-white"
											dangerouslySetInnerHTML={{ __html: item.title }}
										/>
										<p className="font-[300] text-[16px] mt-4 leading-[20px] text-white/90">{item.desc}</p>
									</div>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
				</FadeInUp>
			</div>
		</section>
	);
};

export default FeatureSet;
