"use client";

import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";

interface OmnichannelCard {
	link: string;
	image: string;
	title: string;
	desc: string;
}

interface OmnichannelAIProps {
	data: {
		heading: string;
		data: OmnichannelCard[];
	};
}

const OmnichannelAI: React.FC<OmnichannelAIProps> = ({ data }) => {
	const { heading, data: cards } = data;

	return (
		<section className="OmnichannelAI essential_mobile sec-padding !pt-0 relative">
			<div className="container">
				<div className="top-section max-w-[1000px] mx-auto">
					<h2 className="section-title-h2 text-center">{heading}</h2>
				</div>

				<div className="card-container mt-10 md:mt-20">
					<Swiper
						spaceBetween={30}
						slidesPerView={1}
						pagination={{ clickable: true }}
						modules={[Pagination, Autoplay]}
						speed={1000}
						autoplay
						breakpoints={{
							768: { slidesPerView: 2 },
							1024: { slidesPerView: 3 },
						}}
						className="!pb-15 sm:!pb-20 lg:!pb-0"
					>
						{cards.map((card, index) => (
							<SwiperSlide key={index}>
								<div className="card h-full flex flex-col">
									<Link href={card.link}>
										<Image
											src={card.image}
											width={400}
											height={400}
											alt={card.title}
											className="mb-4 rounded-lg w-full"
										/>
										<h3 className="text-[24px] font-nunito font-semibold mb-4 leading-[28px]">{card.title}</h3>
										{card.desc && <p className="font-[300] text-[16px] text-[#71717A]">{card.desc}</p>}
									</Link>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>

			{/* Background Glows */}
			<div className="absolute -bottom-14 -z-10 -left-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-50"></div>
			<div className="absolute -top-14 -z-10 -right-32 bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)] w-[250px] h-[250px] rounded-[50%] blur-[100px] opacity-40"></div>
		</section>
	);
};

export default OmnichannelAI;
