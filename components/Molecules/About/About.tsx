import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import React from "react";

export default function About() {
	return (
		<section className="sec-padding relative overflow-hidden">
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
					absolute -right-40 -bottom-30 blur-[100px] hidden md:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>

			<div className="container">
				<div className="text-center">
					<p
						className="
							text-base
							font-semibold
							bg-clip-text
							uppercase
							text-transparent
							bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
						"
					>
						About us
					</p>

					<h2 className="section-title-h2 mt-7">
						Meet Witzo <br /> Your AI Agent Development Agency
					</h2>

					<p className="mt-7 max-w-[1174px] text-content-body-text font-medium mx-auto">
						Witzo specializes in building custom AI agents for businesses across industries using cutting-edge tools
						that automate and simplify complex operations. Our dedicated team of AI specialists brings their expertise
						in developing fast, intelligent, and autonomous AI-powered agents that are personalized to your business
						requirements. With the latest LLMs (Large Language Models) and innovative frameworks, we develop AI agents
						for healthcare, E-commerce, education, real estate, HR, finance, banking, hospitality, and other industries.
					</p>
					<p className="mt-3 max-w-[1174px] text-content-body-text font-medium mx-auto">
						Our virtual agent development company, Witzo, builds AI agents in compliance with industry best practices
						and security standards. From voice AI agents to chat AI agents, our future-proof AI agent development
						solutions increase your business efficiency.
					</p>
					<AnimatedButton href="/contact-us" variant="gradient" className="mt-10 ">
						Build for me
					</AnimatedButton>
				</div>
			</div>
		</section>
	);
}
