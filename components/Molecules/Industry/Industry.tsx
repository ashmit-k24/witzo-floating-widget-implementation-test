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

export const IMAGES_URLS = {
	HEALTHCARE: "/assets/Healthcare.webp",
	ECOMMERCE: "/assets/E-commerce.webp",
	EDUCATION: "/assets/Education.webp",
	REALESTATE: "/assets/Real-estate.webp",
};
interface IndustryItem {
	title: string;
	image: string;
	description: string;
	href?: string;
}

const Industries: IndustryItem[] = [
	{
		title: "Healthcare",
		image: IMAGES_URLS.HEALTHCARE,
		description:
			"Our conversational AI development for healthcare institutions is HIPAA-compliant and handles appointment bookings, prescription reminders, medical FAQs, etc.",
		href: "#",
	},
	{
		title: "E-commerce",
		image: IMAGES_URLS.ECOMMERCE,
		description:
			"E-commerce businesses can provide multilingual support, 24/7 customer service, and automatically handle returns or complaints with our AI agents.",
		href: "#",
	},
	{
		title: "Education",
		image: IMAGES_URLS.EDUCATION,
		description:
			"We train AI agents with academic knowledge to improve student learning and streamline faculty support.",
		href: "#",
	},
	{
		title: "Real Estate",
		image: IMAGES_URLS.REALESTATE,
		description:
			"From lead follow-ups to personalized property suggestions, our AI agents boost lead-to-sale conversion for real estate.",
		href: "#",
	},
	{
		title: "Healthcare",
		image: IMAGES_URLS.HEALTHCARE,
		description:
			"Our conversational AI development for healthcare institutions is HIPAA-compliant and handles appointment bookings, prescription reminders, medical FAQs, etc.",
		href: "#",
	},
	{
		title: "E-commerce",
		image: IMAGES_URLS.ECOMMERCE,
		description:
			"E-commerce businesses can provide multilingual support, 24/7 customer service, and automatically handle returns or complaints with our AI agents.",
		href: "#",
	},
	{
		title: "Education",
		image: IMAGES_URLS.EDUCATION,
		description:
			"We train AI agents with academic knowledge to improve student learning and streamline faculty support.",
		href: "#",
	},
	{
		title: "Real Estate",
		image: IMAGES_URLS.REALESTATE,
		description:
			"From lead follow-ups to personalized property suggestions, our AI agents boost lead-to-sale conversion for real estate.",
		href: "#",
	},
];

export default function Industry() {
	const prevRef = useRef<HTMLButtonElement | null>(null);
	const nextRef = useRef<HTMLButtonElement | null>(null);
	const [swiperInstance, setSwiperInstance] = useState<import("swiper").Swiper | null>(null);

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
		<section className="sec-padding essential_mobile relative">
			<div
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
			></div>
			<div className="container">
				<p
					className="
          text-base font-semibold bg-clip-text uppercase text-transparent
          bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
        "
				>
					Industries
				</p>
				<h2 className="section-title-h2 font-medium mb-14 text-midnightBlue mt-3">AI Agents For Every Industry</h2>

				<div className="relative hidden md:block">
					<button
						ref={prevRef}
						className="w-15 h-15 cursor-pointer flex justify-center items-center border border-[#000000] rounded-full shadow absolute right-20 -top-[120px] z-10 transition-colors duration-300 ease-in-out"
					>
						<ArrowLeft />
					</button>
					<button
						ref={nextRef}
						className="w-15 h-15 flex cursor-pointer justify-center items-center border border-[#000000] rounded-full shadow absolute right-0 -top-[120px]  z-10 transition-colors duration-300 ease-in-out"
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
						640: { slidesPerView: 2 },
						1024: { slidesPerView: 4, pagination: false },
					}}
					pagination={{ clickable: true, el: ".swiper-pagination" }}
					onSwiper={setSwiperInstance}
					className="recent-posts-slider"
				>
					{Industries.map((item, idx) => (
						<SwiperSlide key={`${item.title}-${idx}`}>
							<div
								className="
									card w-full group relative overflow-hidden
									transform transition-transform duration-500 ease-in-out
								"
							>
								<Link href={item.href || ""}>
									<Image
										src={item.image || ""}
										alt={item.title}
										width={1000}
										height={1000}
										className="w-full h-[400px] object-cover rounded-[24px]"
									/>
								</Link>
								<div className="content absolute bottom-0 w-full p-6 z-50">
									<Link href={item.href || ""}>
										<h3 className="text-white text-xl font-medium">{item.title || ""}</h3>
									</Link>
									<p
										className="
                                            mt-3 text-[16px] text-white
                                            max-h-0 overflow-hidden
                                            transition-[max-height] duration-500 ease-in-out
                                            group-hover:max-h-[120px]
                                        "
									>
										{item.description || ""}
									</p>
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

					<div className="swiper-pagination block md:hidden" />
				</Swiper>
			</div>
		</section>
	);
}
