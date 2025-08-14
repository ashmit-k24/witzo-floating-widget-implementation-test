"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import Image from "next/image";

const demoCards = [
	{
		title: "Customer Call Service Agent",
		description: "Experience our AI voice bot Handling customer queries in real time",
		image: "/assets/Customer-Call-Service-Agent.webp",
	},
	{
		title: "Customer Chat Service Agent",
		description: "Experience our AI Chat bot Handling customer queries in real time",
		image: "/assets/Customer-Chat-Service-Agent.webp",
	},
];

export default function OurAIAgent() {
	return (
		<section className="w-full sec-padding lg:!pt-0 bg-white relative md:overflow-hidden">
			<div
				className="
					right-shape w-[187px] h-[489px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-30 -top-[10%] md:top-30 blur-[100px]
				 bg-[linear-gradient(180.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div
				className="
					right-shape w-[217px] h-[437px] z-0 rotate-[45deg] opacity-[0.4]
					absolute -right-40 top-[80%] md:top-30 blur-[100px] hidden md:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div className="container">
				<div className="text-center mb-12">
					<p className="text-base font-semibold bg-clip-text uppercase text-transparent bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]">
						Our AI Agent
					</p>
					<h2 className="section-title-h2 text-center max-w-3xl mx-auto md:mb-3 mt-3">
						Live AI Product Demos You Can Interact With Right Now
					</h2>
				</div>
			</div>
			<div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 z-30">
				{demoCards.map((card, idx) => (
					<div key={idx} className="rounded-xl overflow-hidden bg-white shadow-2xl">
						<div className="relative">
							<Image
								src={card.image}
								alt={card.title}
								height={315}
								width={630}
								className="w-full h-[300px] md:h-auto object-cover"
							/>
							<div className="absolute top-4 left-4 p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
								<button className="bg-[#230B40] text-white px-8 py-[5px] rounded-full font-normal text-sm hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform  w-full">
									Reduces response time by 60%
								</button>
							</div>
						</div>

						<div className="p-6">
							<h3 className="text-[24px] md:text-[28px] xl:text-[32px] font-normal mb-4 leading-[130%]">
								{card.title}
							</h3>
							<div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
								<p className=" w-[100%] text-content-body-text lg:w-[60%]">{card.description || ""}</p>
								<AnimatedButton href="/contact-us" variant="gradient" className="mt-2 md:mt-0 shrink-0">
									Build for me
								</AnimatedButton>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
