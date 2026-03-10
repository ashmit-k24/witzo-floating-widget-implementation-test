"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { NavigationOptions } from "swiper/types";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FadeInUp from "@/components/Animations/FadeInUp";

interface IndustryCard {
	title: string;
	description?: string;
	icon?: string;
	image?: string;
	alt?: string;
	href?: string;
}

interface IndustryProps {
	data: {
		SmallHeading?: string;
		Heading?: string;
		card?: IndustryCard[];
	};
}

const Industry: React.FC<IndustryProps> = ({ data }) => {
	const prevRef = useRef<HTMLButtonElement | null>(null);
	const nextRef = useRef<HTMLButtonElement | null>(null);
	const [swiperInstance, setSwiperInstance] = useState<import("swiper").Swiper | null>(null);

	const industryData = Array.isArray(data?.card) ? data.card : [];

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
		<section className="sec-padding essential_mobile relative bg-VariantBlack" id="industry-section">
			{/* <div
				className="
                right-shape
                absolute
                left-[45%] -top-[40%]
                w-[400px] h-[437px]
                -z-1 rotate-[90deg]
                hidden md:block
                opacity-40
                blur-[100px]
                bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
            "
			></div> */}
			<div className="container">
				<p
					className="
          text-base font-semibold bg-clip-text uppercase text-transparent
          bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
        "
				>
					{data?.SmallHeading || ""}
				</p>
				<FadeInUp delay={0.3}>
					<h2 className="section-title-h2 font-medium mb-8 md:mb-14 text-white mt-3">{data?.Heading || ""}</h2>
				</FadeInUp>

				<div className="relative hidden md:block">
					<button
						ref={prevRef}
						className="w-15 h-15 cursor-pointer flex justify-center hover:bg-white text-white hover:text-black items-center border border-white rounded-full shadow absolute right-20 -top-[120px] z-10 transition-colors duration-300 ease-in-out"
					>
						<ArrowLeft />
					</button>
					<button
						ref={nextRef}
						className="w-15 h-15 flex cursor-pointer justify-center items-center text-white border hover:bg-white hover:text-black border-white rounded-full shadow absolute right-0 -top-[120px]  z-10 transition-colors duration-300 ease-in-out"
					>
						<ArrowRight />
					</button>
				</div>
			</div>

			<div className="container ">
				<Swiper
					modules={[Navigation, Autoplay, Pagination]}
					spaceBetween={20}
					slidesPerView={1}
					autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
					loop
					speed={400}
					breakpoints={{
						0: { slidesPerView: 1 },
						640: { slidesPerView: 2 },
						1024: { slidesPerView: 3, pagination: false },
						1280: { slidesPerView: 4, pagination: false },
					}}
					pagination={{ clickable: true, el: ".swiper-pagination" }}
					onSwiper={setSwiperInstance}
					className="recent-posts-slider"
				>
					{industryData.map((item: IndustryCard, idx: number) => (
						<SwiperSlide key={`${item.title}-${idx}`}>
							<div
								className="
                                card w-full group relative overflow-hidden
                                transform transition-transform duration-500 ease-in-out
                            "
							>
								<Link href={item.href || "#"}>
									{item.image ? (
										<Image
											src={item?.image || ""}
											alt={item?.alt || item.title}
											width={1000}
											height={1000}
											className="w-full h-[400px] object-cover rounded-[24px]"
										/>
									) : (
										<div className="w-full h-[400px] flex items-center justify-center bg-gray-200 rounded-[24px] text-gray-500">
											No Image
										</div>
									)}
								</Link>
								<div className="content absolute bottom-0 w-full p-6 z-50">
									<Link href={item.href || ""}>
										<h3 className="text-white text-xl font-medium">{item.title || ""}</h3>
									</Link>
									{item?.description && (
										<p
											className="
                                            mt-3 text-[16px] text-white
                                            max-h-0 overflow-hidden
                                            transition-[max-height] duration-500 ease-in-out
                                            group-hover:max-h-[120px]
                                        "
										>
											{item?.description || ""}
										</p>
									)}
								</div>
								<div
									className="
                                        overlay
                                        absolute inset-0
                                        rounded-[24px]
                                        bg-[linear-gradient(180deg,rgba(0,16,18,0)_39.27%,rgba(0,16,18,0.72)_94.51%)]
                                    "
								/>
							</div>
						</SwiperSlide>
					))}

					<div className="swiper-pagination block md:hidden relative -mb-1" />
				</Swiper>
			</div>
		</section>
	);
};

export default Industry;
