"use client";
import React from "react";
import VoiceAgent from "../../../public/assets/json/Voice-Agent.json";
import ChatAgent from "../../../public/assets/json/Chat-Agent.json";
import Lottie from "react-lottie-player";
import AIAGENT from "../../../public/assets/json/AI-Agents.json";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";

const agents = [
	{
		image: IMAGE_URLS.CUSTOMER_SUPPORT,
		title: "Customized Development",
		description:
			"To develop an AI agent, we focus on integrating specific aspects of your business to make it a customized solution, designed just for your operations.",
	},
	{
		image: IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS,
		title: "Professional Expertise",
		description:
			"Our team at Witzo consists of AI specialists and experienced developers who use their expertise to build your AI agents. ",
	},
	{
		image: IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS,
		title: "Innovative Solutions",
		description:
			"Every AI agent project that we undertake is built with the latest technologies and tools to provide innovative solutions to businesses.",
	},
	{
		image: IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS,
		title: "End-to-End Services",
		description:
			"From identifying the AI agent needs and development to the integration and support, our team provides end-to-end services.",
	},
];

export default function WhyChooseUs() {
	return (
		<section className="sec-padding bg-cover bg-center" style={{ backgroundImage: "url('/assets/who-we-are.webp')" }}>
			<div className="container">
				<h2 className="section-title-h2 text-white text-center">What Are AI Agents?</h2>
				<p className="text-center text-white max-w-[1050px] mx-auto mt-7">
					Our virtual agent development company, Witzo, builds AI agents in compliance with industry best practices and
					security standards. From voice AI agents to chat AI agents, our future-proof AI agent development solutions
					increase your business efficiency.
				</p>

				<div className="mt-10 lg:mt-14">
					<div className="grid md:grid-cols-2 gap-5">
						{agents.map((agent, idx) => (
							<div key={idx} className="flex flex-col h-auto border border-white/20 rounded-[20px] p-5 xl:p-7">
								<Image
									src={agent.image}
									height={121}
									width={121}
									className="h-[60px] w-[60px] object-contain transition"
									alt=""
								/>
								<h3 className="text-[24px] xl:text-[28px] my-2 text-white">{agent.title}</h3>
								<p className="text-white">{agent.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
