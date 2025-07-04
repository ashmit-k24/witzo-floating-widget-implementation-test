"use client";
import React, { useRef, useEffect } from "react";
import VoiceAgent from "../../../public/assets/json/Voice-Agent.json";
import ChatAgent from "../../../public/assets/json/Chat-Agent.json";
import Lottie from "react-lottie-player";
import AIAGENT from "../../../public/assets/json/AI-Agents.json";

const stats = [
	{
		value: "10x",
		description: "Faster Task Automation",
	},
	{
		value: "68%",
		description: "Boost In Customer Satisfaction",
	},
	{
		value: "70%",
		description: "Reduction In Operational Costs",
	},
];

const agents = [
	{
		image: VoiceAgent,
		title: "Voice Agent",
		description:
			"Our virtual agent development company, Witzo, builds AI agents in compliance with industry best practices and security standards. From voice AI agents to chat AI agents, our future-proof AI agent development solutions increase your business efficiency.",
	},
	{
		image: ChatAgent,
		title: "Chat Agent",
		description:
			"Reduce business costs and provide customer support 24/7 with our chat-based AI agents. We train the AI agents with your business data, maintaining high security standards, so they can generate responses in your brand’s voice, which helps improve customer interaction.",
	},
];

export default function WhoWeAre() {
	const sectionRef = useRef<HTMLDivElement | null>(null);
	const lineRefs = useRef<HTMLDivElement[]>([]);

	// When section enters viewport, animate all lines
	useEffect(() => {
		if (!sectionRef.current) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					lineRefs.current.forEach((el) => el?.classList.add("animate-clip"));
					observer.disconnect();
				}
			},
			{ threshold: 0.5 },
		);
		observer.observe(sectionRef.current);
		return () => observer.disconnect();
	}, []);

	return (
		<section className="sec-padding bg-cover bg-center" style={{ backgroundImage: "url('/assets/who-we-are.webp')" }}>
			<div className="container">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="section-title-h2 text-white">
						Boost Productivity, Drive Growth & Cut Costs With Our AI Agents
					</h2>
				</div>

				<div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
					{stats.map((stat, idx) => (
						<div key={idx}>
							<h3
								className="text-5xl lg:text-6xl xl:text-7xl font-normal w-fit mx-auto uppercase bg-clip-text text-transparent"
								style={{
									backgroundImage:
										"linear-gradient(292.01deg, #F9DAC3 3.52%, #FE4D3A 25.14%, #BD23A1 46.34%, #7908FB 69.99%, #471791 88.35%)",
								}}
							>
								{stat.value || ""}
							</h3>
							<p className="mt-2 text-base xl:text-xl font-medium text-white/60">{stat.description || ""}</p>
						</div>
					))}
				</div>

				<div>
					<h2 className="section-title-h2 text-white text-center mt-16 md:mt-20 lg:mt-30">What Are AI Agents?</h2>
					<p className="text-center text-white max-w-[1050px] mx-auto mt-7">
						Our virtual agent development company, Witzo, builds AI agents in compliance with industry best practices
						and security standards. From voice AI agents to chat AI agents, our future-proof AI agent development
						solutions increase your business efficiency.
					</p>
					<div>
						<Lottie
							loop
							animationData={AIAGENT}
							play
							className="
                              	 w-[160px] md:w-[370px]
                                object-contain
                                transition
								mx-auto mt-8
                            "
						/>
						{/* <Image src={IMAGE_URLS.AI_AGENTS} height={250} width={303} alt="" className="mx-auto mt-8 px-8 md:px-0" /> */}
						<div
							className="
								mx-auto
								w-[2px]
								h-[118px]
								bg-[linear-gradient(0deg,_#F9DAC3_-5.59%25,_#FE4D3A_28.89%25,_#BD23A1_62.71%25,_#7908FB_100.44%25,_#471791_129.71%25)]
							"
						/>

						<div className="flex items-center justify-center max-w-[893px] mx-auto">
							<div className="flex-1 flex items-center">
								<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
								<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
							</div>

							<div className="px-4 md:mx-6">
								<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
									<button className="bg-[#230B40] text-white px-4 md:px-8 py-[6px] md:py-[10px] rounded-full font-normal text-sm md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
										Explore Our AI Agents
									</button>
								</div>
							</div>

							<div className="flex-1 flex items-center">
								<div className="w-3 h-3 bg-white rounded-full flex-shrink-0"></div>
								<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
							</div>
						</div>

						<div className="grid md:grid-cols-2 gap-5 mt-8">
							{agents.map((agent, idx) => (
								<div key={idx} className="flex flex-col h-auto border border-white/20 rounded-[20px] p-5 xl:p-7">
									<Lottie
										loop
										animationData={agent.image}
										play
										className="
											h-[121px] w-[121px]
											object-contain
											transition
										"
									/>
									<h3 className="text-[28px] xl:text-[36px] my-2 text-white">{agent.title}</h3>
									<p className="text-white">{agent.description}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
