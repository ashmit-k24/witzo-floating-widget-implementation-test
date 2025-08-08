"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Feature {
	number: string;
	title: string;
	description: string;
}

interface YourNeedMobileProps {
	data: {
		heading: string;
		features: Feature[];
	};
}

const YourNeedMobile: React.FC<YourNeedMobileProps> = ({ data }) => {
	const prevRef = useRef<HTMLButtonElement>(null);
	const nextRef = useRef<HTMLButtonElement>(null);

	return (
		<section
			className="sec-padding bg-cover bg-center relative YourNeedMobile essential_mobile block lg:hidden"
			style={{ backgroundImage: "url('/assets/Benefits-bg.webp')" }}
		>
			<div className="container relative">
				<div className="top-section mb-16">
					<h2 className="section-title-h2 text-white">{data.heading || ""}</h2>
				</div>

				<button
					ref={prevRef}
					className="w-10 h-10 cursor-pointer flex justify-center items-center border border-[#fff] rounded-full shadow absolute right-20 top-20 z-10"
				>
					<ArrowLeft color="#fff" />
				</button>
				<button
					ref={nextRef}
					className="w-10 h-10 cursor-pointer flex justify-center items-center border border-[#fff] rounded-full shadow absolute right-5 top-20 z-10"
				>
					<ArrowRight color="#fff" />
				</button>

				<Swiper
					modules={[Navigation, Pagination, Autoplay]}
					spaceBetween={20}
					loop={true}
					speed={400}
					autoplay={{
						delay: 3000,
						disableOnInteraction: false,
						pauseOnMouseEnter: true,
					}}
					navigation={{
						prevEl: prevRef.current!,
						nextEl: nextRef.current!,
					}}
					pagination={{
						clickable: false,
					}}
					breakpoints={{
						640: { slidesPerView: 1 },
						768: { slidesPerView: 2 },
						1024: { slidesPerView: 3 },
					}}
					onBeforeInit={(swiper) => {
						// bind navigation elements before init
						if (typeof swiper.params.navigation === "object") {
							swiper.params.navigation.prevEl = prevRef.current;
							swiper.params.navigation.nextEl = nextRef.current;
						}
					}}
				>
					{data.features.map((feature, index) => (
						<SwiperSlide key={index}>
							<div className="cards flex flex-col">
								<p className="text-[#fffefdc0] text-[20px] mb-14">{feature.number}</p>
								<h3 className="text-white mb-3 text-[20px]">{feature.title}</h3>
								<p className="text-[#fffefd95]">{feature.description}</p>
							</div>
						</SwiperSlide>
					))}
				</Swiper>

				<div className="swiper-pagination block md:hidden" />
			</div>
		</section>
	);
};

export default YourNeedMobile;
