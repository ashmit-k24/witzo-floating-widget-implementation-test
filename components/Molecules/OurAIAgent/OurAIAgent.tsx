"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import Image from "next/image";

const demoCards = [
	{
		title: "Customer Call Service Agent",
		description: "Experience our AI voice bot Handling customer queries in real time",
		image: "/assets/Untitled-1.png",
	},
	{
		title: "Customer Chat Service Agent",
		description: "Experience our AI Chat bot Handling customer queries in real time",
		image: "/assets/Untitled-2.png",
	},
];

export default function OurAIAgent() {
	return (
		<section className="w-full py-16 bg-white">
			<div className="text-center mb-12">
				<p className="text-base font-semibold bg-clip-text uppercase text-transparent bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]">
					Our AI Agent
				</p>
				<h2 className="section-title-h2 text-center max-w-3xl mx-auto mb-3 mt-3">
					AI Product Demos You Can Interact With Right Now
				</h2>
			</div>

			<div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
				{demoCards.map((card, idx) => (
					<div key={idx} className="rounded-xl overflow-hidden bg-white shadow-2xl">
						<div className="relative">
							<Image
								src={card.image}
								alt={card.title}
								height={315}
								width={630}
								className="w-full h-auto object-cover"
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
							<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
								<p className="md:text-sm w-[100%] md:w-[60%]">{card.description || ""}</p>
								<AnimatedButton variant="gradient" className="mt-2 md:mt-0 shrink-0">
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
