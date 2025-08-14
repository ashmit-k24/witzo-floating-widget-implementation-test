"use client";

import React, { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

interface WhyChooseMobileProps {
	data: {
		Heading: string;
		card: { title: string; description: string; icon?: string }[];
	};
}

const WhyChooseMobile: React.FC<WhyChooseMobileProps> = ({ data }) => {
	const swiperContainerRef = useRef<HTMLDivElement | null>(null);
	const prevRef = useRef<HTMLButtonElement | null>(null);
	const nextRef = useRef<HTMLButtonElement | null>(null);
	const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);

	useEffect(() => {
		if (
			swiperInstance &&
			prevRef.current &&
			nextRef.current &&
			swiperInstance.params.navigation &&
			typeof swiperInstance.params.navigation === "object"
		) {
			swiperInstance.params.navigation.prevEl = prevRef.current;
			swiperInstance.params.navigation.nextEl = nextRef.current;
			swiperInstance.navigation.init();
			swiperInstance.navigation.update();
		}
	}, [swiperInstance]);

	useEffect(() => {
		if (!swiperContainerRef.current) return;

		const instance = new Swiper(swiperContainerRef.current, {
			modules: [Navigation, Pagination],
			spaceBetween: 20,
			autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true },
			loop: true,
			speed: 400,
			breakpoints: {
				640: { slidesPerView: 2 },
				768: { slidesPerView: 2 },
				1024: { slidesPerView: 3, pagination: false },
			},
			pagination: { clickable: true, el: ".swiper-pagination" },
			navigation: {
				prevEl: prevRef.current,
				nextEl: nextRef.current,
			},
		});
		setSwiperInstance(instance);
	}, []);

	return (
		<section className="essential_mobile relative block xl:hidden">
			<div className="container">
				<div className="relative">
					<button
						ref={prevRef}
						className="w-10 h-10 cursor-pointer flex justify-center items-center border border-[#000000] rounded-full shadow absolute left-28 top-60 z-10 transition-colors duration-300 ease-in-out"
					>
						<ArrowLeft />
					</button>
					<button
						ref={nextRef}
						className="w-10 h-10 flex cursor-pointer justify-center items-center border border-[#000000] rounded-full shadow absolute right-28 top-60  z-10 transition-colors duration-300 ease-in-out"
					>
						<ArrowRight />
					</button>
				</div>
			</div>

			<div className="container ">
				<div ref={swiperContainerRef} className="swiper recent-posts-slider">
					<div className="swiper-wrapper">
						{data.card.map((item, idx) => (
							<div key={idx} className="swiper-slide group">
								<div className="relative why-choose-card h-auto text-center px-3 py-7">
									<div
										aria-hidden="true"
										className="
                                            absolute inset-y-0 right-0 sm:w-[2px]
                                            [background-image:linear-gradient(to_top,_#000000_4.63%,_rgba(29,59,64,0)_90.62%)]
                                            group-last:hidden
                                        "
									/>
									<Image
										src={item.icon || IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS}
										height={47}
										width={47}
										alt=""
										className="h-[60px] w-[60px] mx-auto object-contain"
									/>
									<h3 className="mt-4 text-[18px] lg:text-[22px] leading-[1.2] text-midnightBlue font-nunito font-semibold">
										{item.title}
									</h3>
									<p className="mt-2 text-[#363636] text-sm lg:text-base">{item.description}</p>
								</div>
							</div>
						))}
					</div>
					<div className="swiper-pagination block md:hidden" />
				</div>
			</div>
		</section>
	);
};
export default WhyChooseMobile;
