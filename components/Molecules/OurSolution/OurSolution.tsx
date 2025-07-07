import { IMAGE_URLS } from "@/constants/images.constants";
import React from "react";
import Image from "next/image";

export default function OurSolution() {
	return (
		<section className="sec-padding mt-10">
			<div className="container">
				<div className="flex flex-col md:flex-row gap-x-20">
					<div className="w-full md:w-1/2 my-auto">
						<h2 className="section-title-h2 mb-5">Our Solutions</h2>
						<p className="text-[#4C4C4C]">
							At Witzo, our solutions include voice-based, chat-based, and e-commerce AI agents that simplify complex
							workflows, increase productivity, and save countless hours in repetitive tasks. Our AI agents are powered
							by the latest technologies and tools that match the changing requirements of various industries. We focus
							on developing smart AI agents that autonomously perform tasks with minimal human intervention. Witzo’s AI
							agent development services are fast, secure, affordable, and reliable.
						</p>
						<p className="text-[#4C4C4C]">
							We don’t build basic chat or voice bots, but we develop intelligent AI agents that think, learn, and scale
							with your business.
						</p>
						<p className="text-[#4C4C4C]">
							Our solutions for the future will focus on building a SaaS-based platform that allows businesses to
							develop their own AI agents as per their needs. With our full-fledged AI agent development platform,
							businesses can easily build their AI agents with an affordable subscription.
						</p>
					</div>
					<div className="w-full md:w-1/2">
						<Image
							src={IMAGE_URLS.BIRTH_OF_WITZO}
							alt=""
							height={1000}
							width={1000}
							className="h-[300px] md:h-[500px] mt-5 md:mt-0 w-auto object-cover rounded-[24px]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
