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

// const features = [
// 	{
// 		icon: IMAGE_URLS.SUPPORT_EXPENSES,
// 		title: (
// 			<>
// 				Saves 70% <br /> support expenses
// 			</>
// 		),
// 		description:
// 			"With Witzo's AI chat agents, your business can save up to 70% of support expenses without compromising the customer service quality or increasing your team's workload.",
// 	},
// 	{
// 		icon: IMAGE_URLS.CAPTURES_LEADS,
// 		title: (
// 			<>
// 				Captures <br />
// 				leads 24/7
// 			</>
// 		),
// 		description:
// 			"Witzo's AI chat agents engage visitors around the clock, ensuring you never miss a potential customer—even outside business hours.",
// 	},
// 	{
// 		icon: IMAGE_URLS.INCREASES_UPSELLING,
// 		title: (
// 			<>
// 				Increases upselling <br />
// 				conversion rates
// 			</>
// 		),
// 		description:
// 			"By suggesting relevant add-ons at the right moment, Witzo's agents help boost average order value and drive more revenue.",
// 	},
// 	{
// 		icon: IMAGE_URLS.OMNICHANNEL_PLATFORM,
// 		title: (
// 			<>
// 				Omnichannel platform <br />
// 				deployment ready
// 			</>
// 		),
// 		description:
// 			"We build and deploy AI chat agents on multiple platforms, so your customers have consistent support anytime on channels like WhatsApp, website, social media, and app.",
// 	},
// 	{
// 		icon: IMAGE_URLS.HANDLES_TRAFFIC,
// 		title: (
// 			<>
// 				Handles traffic <br />
// 				spikes efficiently{" "}
// 			</>
// 		),
// 		description:
// 			"Our conversational AI agent easily handles traffic spikes to your website, Instagram, or app, and helps you scale in peak business seasons without any impact on the response time or the quality.",
// 	},
// 	{
// 		icon: IMAGE_URLS.SEAMLESS_LIVE,
// 		title: (
// 			<>
// 				Seamless live <br />
// 				agent transfer{" "}
// 			</>
// 		),
// 		description:
// 			"We build chat AI agents that can seamlessly transfer the conversation to a live agent in your internal team with all the context and recommendations.",
// 	},
// 	{
// 		icon: IMAGE_URLS.CUSTOMIZABLE,
// 		title: (
// 			<>
// 				Customizable for <br />
// 				every industry{" "}
// 			</>
// 		),
// 		description:
// 			"At Witzo, we develop AI chat agents that is customized for every industry, from healthcare and e-commerce to manufacturing and banking, while complying with the industry regulations.",
// 	},
// 	{
// 		icon: IMAGE_URLS.REAL_TIME,
// 		title: (
// 			<>
// 				Real-time <br />
// 				performance analytics{" "}
// 			</>
// 		),
// 		description:
// 			"With live dashboards and detailed performance tracking, you can get real-time analytics of how your AI chat agents are working and also get insights into response quality, customer engagement, conversions, etc.",
// 	},
// 	{
// 		icon: IMAGE_URLS.DELIVERS,
// 		title: (
// 			<>
// 				Delivers <br />
// 				context-aware responses{" "}
// 			</>
// 		),
// 		description:
// 			"Our AI chat agents respond with contextual understanding, which allows them to provide accurate, natural, and quick responses to handle customer queries.",
// 	},
// 	{
// 		icon: IMAGE_URLS.GDPR_COMPLIANT,
// 		title: (
// 			<>
// 				GDPR-compliant <br />
// 				data security{" "}
// 			</>
// 		),
// 		description:
// 			"Witzo builds AI agents with privacy in mind. Our AI chat agent development process includes following the GDPR (General Data Protection Regulation) for encrypted interactions.",
// 	},
// ];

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
										className="h-[47px] w-[47px] mx-auto object-contain"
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
