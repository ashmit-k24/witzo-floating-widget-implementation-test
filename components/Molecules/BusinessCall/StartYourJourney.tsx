import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Activity, AudioWaveform, PackageSearch, Ticket } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function StartYourJourney() {
	return (
		<section className="relative z-50 pb-30">
			<div
				className="
					right-shape w-[240px] md:w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-[40%] md:-left-40 -top-30 blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div
				className="
					right-shape w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -right-40 -bottom-30 blur-[100px] hidden xl:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div className="container">
				<div className="flex flex-col md:flex-row gap-10 md:gap-30">
					<div className="md:w-1/2 my-auto">
						<h2 className="section-title-h2 text-white">
							Start Your Journey With a Custom AI Agent Built for Your E-Commerce Success
						</h2>
						<p className="text-white mx-auto my-6">
							Witzo is a leading company that specializes in developing AI agent for Ecommerce businesses to help them
							automate their e-commerce operations. Our team of AI specialists customizes the AI agents to match your
							online store’s needs. Using the latest technology and tools, we build AI agents that can:
						</p>

						<ul>
							<li className="text-white/80 mb-5 flex gap-2">
								<Activity size={20} strokeWidth={1.25} />
								Improve e-commerce sales{" "}
							</li>
							<li className="text-white/80 mb-5 flex gap-2">
								<AudioWaveform size={20} strokeWidth={1.25} />
								Be your customer’s personal shopping assistant{" "}
							</li>
							<li className="text-white/80 mb-5 flex gap-2">
								<Ticket size={20} strokeWidth={1.25} />
								Automate ticket handling and
							</li>
							<li className="text-white/80 mb-5 flex gap-2">
								<PackageSearch size={20} strokeWidth={1.25} />
								Provide personalized product recommendations
							</li>
						</ul>
					</div>
					<div className="md:w-1/2">
						<Image
							src={IMAGE_URLS.STREAMLINE_BUSINESS}
							width={600}
							height={600}
							alt=""
							className="object-cover rounded-[24px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
