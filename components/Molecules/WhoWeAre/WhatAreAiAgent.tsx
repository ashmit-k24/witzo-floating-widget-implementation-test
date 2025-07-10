"use client";
import React from "react";
import { motion } from "framer-motion";

import VoiceAgent from "../../../public/assets/json/Voice-Agent.json";
import ChatAgent from "../../../public/assets/json/Agent-chat.json";
import Lottie from "react-lottie-player";
import AIAGENT from "../../../public/assets/json/AI-Agents.json";
import Link from "next/link";

export default function WhatAreAiAgent() {
	return (
		<div>
			<motion.h2
				className="section-title-h2 text-white text-center mt-16 md:mt-20 lg:mt-30"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.5 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				What Are AI Agents?
			</motion.h2>
			<motion.p
				className="text-center text-white  mx-auto mt-7"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.5 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				AI agents have the capability of automating tasks in various business workflows. These agents use LLMs and other
				technologies to act on a user’s behalf in a consistent and reliable way. Businesses like yours can be more
				efficient with the help of AI agents because they operate with advanced intelligence.
			</motion.p>

			<div>
				<Lottie
					loop
					animationData={AIAGENT}
					play
					className="w-[270px] md:w-[370px] object-contain transition mx-auto mt-8"
				/>

				{/* Vertical line grows top-to-bottom on scroll into view */}
				<motion.div
					className="mx-auto w-[2px] h-[118px] bg-[linear-gradient(0deg,_#F9DAC3_-5.59%25,_#FE4D3A_28.89%25,_#BD23A1_62.71%25,_#7908FB_100.44%25,_#471791_129.71%25)]"
					initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
					whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
					transition={{ duration: 0.8, ease: "easeInOut" }}
				/>

				{/* Connector section */}
				<motion.div
					className="flex items-center justify-center max-w-[893px] mx-auto"
					initial="hidden"
					whileInView="visible"
					variants={{ hidden: {}, visible: {} }}
				>
					<motion.div className="flex-1 flex items-center">
						<motion.div
							className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"
							initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
							whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
							transition={{ duration: 0.8, ease: "easeInOut" }}
						/>
						<motion.div
							className="w-3 h-3 bg-white rounded-full flex-shrink-0"
							initial={{ scale: 0 }}
							whileInView={{ scale: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
						/>
					</motion.div>

					<div className="px-4 md:mx-6">
						<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
							<h2 className="bg-[#230B40] text-white px-4 md:px-8 py-[6px] md:py-[10px] rounded-full font-normal text-sm md:text-base hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
								Explore Our AI Agents
							</h2>
						</div>
					</div>

					<motion.div className="flex-1 flex items-center">
						<motion.div
							className="w-3 h-3 bg-white rounded-full flex-shrink-0"
							initial={{ scale: 0 }}
							whileInView={{ scale: 1 }}
							transition={{ duration: 0.5, delay: 0.4 }}
						/>
						<motion.div
							className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"
							initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
							whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
							transition={{ duration: 0.8, ease: "easeInOut" }}
						/>
					</motion.div>
				</motion.div>

				{/* Manually rendered agent cards */}
				<div className="grid md:grid-cols-2 gap-5 mt-8">
					{/* Voice Agent Card */}
					<div className="flex flex-col h-auto border border-white/20 rounded-[20px] p-5 xl:p-7">
						<Lottie loop animationData={VoiceAgent} play className="h-[121px] w-[121px] object-contain transition" />
						<h3 className="text-[28px] xl:text-[36px] my-2 text-white hover:text-red-400">
							<Link href="ai-voice-agent">Ai Voice Agent</Link>
						</h3>
						<p className="text-white">
							Our voice AI agents recognize human speech and understand customer queries using natural language
							processing (NLP). They are able to easily address concerns and respond with human-like speech in various
							languages as per the user’s preferences.
						</p>
					</div>

					{/* Chat Agent Card */}
					<div className="flex flex-col h-auto border border-white/20 rounded-[20px] p-5 xl:p-7">
						<Lottie loop animationData={ChatAgent} play className="h-[121px] w-[121px] object-contain p-4 transition" />
						<h3 className="text-[28px] xl:text-[36px] my-2 text-white hover:text-red-400">
							<Link href="/ai-chat-agent">Ai Chat Agent</Link>
						</h3>
						<p className="text-white">
							Reduce business costs and provide customer support 24/7 with our chat-based AI agents. We train the AI
							agents with your business data, maintaining high security standards, so they can generate responses in
							your brand’s voice, which helps improve customer interaction.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
