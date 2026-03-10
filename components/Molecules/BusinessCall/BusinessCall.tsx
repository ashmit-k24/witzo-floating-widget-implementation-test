import FadeInUp from "@/components/Animations/FadeInUp";
import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

export default function BusinessCall() {
	return (
		<>
			<section className="relative bg-VariantBlack z-50 pb-20 lg:pb-0 pt-10 md:pt-0">
				<div
					className="
					right-shape w-[240px] md:w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-[40%] md:-left-40 -top-30 blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
				></div>
				{/* <div
				className="
					right-shape w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -right-40 -bottom-30 blur-[100px] hidden xl:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div> */}
				<div className="container relative z-[99999]">
					<div className="flex flex-col md:flex-row gap-10 lg:gap-30">
						<div className="md:w-1/2 my-auto">
							<FadeInUp delay={0.7}>
								<h2 className="section-title-h2 text-white">
									Streamline business calls & customer support with 24/7 AI voice agents
								</h2>
							</FadeInUp>
							<FadeInUp delay={0.7}>
								<p className="text-white mx-auto my-6">
									Businesses can respond quickly to calls, questions, and support requests simply because of AI voice
									agent development. These smart agents support natural conversations, operate continuously and manage
									high volumes with ease. Voice AI agents reduce support strain, increase reaction speeds, and track
									every lead while maintaining seamless operations and happy customers.
								</p>
							</FadeInUp>
							<FadeInUp delay={0.7}>
								<Button href="/contact-us" variant="premium" size="premium" className="!font-normal mt-5">
									Get in touch
								</Button>
							</FadeInUp>
						</div>
						<div className="md:w-1/2 sticky top-10">
							<FadeInUp delay={0.7}>
								<Image
									src={IMAGE_URLS.STREAMLINE_BUSINESS}
									width={600}
									height={600}
									alt=""
									className="object-cover rounded-[24px]"
								/>
							</FadeInUp>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
