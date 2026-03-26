"use client";
import FadeInUp from "@/components/Animations/FadeInUp";
import { useEffect, useState } from "react";
import { DotLottieCanvas } from "@/hooks/DotLottieCanvas";
import ContactForm from "../ContactForm/ContactForm";

export interface VoiceAgentBannerSectionData {
	heading: string;
	lottie_image: string; // dynamic path from public
	description: string;
}

interface VoiceAgentBannerSectionProps {
	data: VoiceAgentBannerSectionData;
}

const VoiceAgentBannerSection: React.FC<VoiceAgentBannerSectionProps> = ({ data }) => {
	// Manual fetch not needed with DotLottieCanvas
	/*
	useEffect(() => {
		if (data.lottie_image) {
			fetch(data.lottie_image)
				.then((res) => res.json())
				.then((json) => setLottieData(json))
				.catch((err) => console.error("Error loading Lottie file:", err));
		}
	}, [data.lottie_image]);
	*/

	return (
		<section className="VoiceAgentBannerSection sec-padding relative z-20">
			<div className="container">
				<div className="flex flex-wrap lg:flex-nowrap gap-10 lg:gap-16">
					<div className="w-full lg:w-7/12">
						<div className="content pt-10 md:pt-10 lg:pt-16">
							{data.lottie_image && (
								<DotLottieCanvas
									src={data.lottie_image}
									loop
									autoplay
									className="h-[110px] w-[110px] object-contain transition"
								/>
							)}
							<FadeInUp delay={0.3}>
								<h1 className="text-white text-3xl !font-normal mb-2">{data?.heading}</h1>
							</FadeInUp>
							<FadeInUp delay={0.5}>
								<p className="text-white">{data?.description}</p>
							</FadeInUp>
						</div>
					</div>

					<div className="form-container relative w-full lg:w-[548px] md:mt-10 lg:my-14 z-0 p-6 lg:p-8 h-fit rounded-[20px] border border-white/20 bg-[#ffffff04] backdrop-blur-xl">
						<FadeInUp delay={0.7}>
							{/* button + gradient divider */}
							<div className="flex items-center justify-center max-w-223.25 mx-auto mb-14">
								<div className="flex-1 flex items-center">
									<div className="w-full h-px bg-linear-to-r from-transparent via-white to-white"></div>
									<div className="w-2 h-2 bg-white rounded-full shrink-0"></div>
								</div>
								<div className="mx-4">
									<div className="p-px rounded-full bg-linear-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
										<button className="bg-black text-white px-[12px] md:px-[20px] py-[8px] rounded-full font-normal text-[12px] md:text-sm hover:bg-linear-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
											Book a demo to see Our AI Agent in action
										</button>
									</div>
								</div>

								<div className="flex-1 flex items-center">
									<div className="w-2 h-2 bg-white rounded-full shrink-0"></div>
									<div className="w-full h-px bg-linear-to-l from-transparent via-white to-white"></div>
								</div>
							</div>

							<ContactForm />
						</FadeInUp>
					</div>
				</div>
			</div>
		</section>
	);
};

export default VoiceAgentBannerSection;
