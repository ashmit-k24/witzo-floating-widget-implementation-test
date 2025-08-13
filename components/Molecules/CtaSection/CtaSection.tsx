"use client";

import AnimatedButton from "@/components/Atoms/AnimatedButton/animatedButton";
import React from "react";
import VoiceAgent from "../../../public/assets/json/Voice-Agent.json";
import Lottie from "react-lottie-player";
export default function CtaSection() {
	return (
		<section className="sec-padding">
			<div className="container">
				<div
					className="flex flex-col md:flex-row gap-5 md:gap-10 justify-center p-6 md:p-0 rounded-[24px] lg:rounded-[40px] bg-cover bg-center"
					style={{ backgroundImage: "url('/assets/who-we-are.webp')" }}
				>
					<div className="w-full md:w-6/12 my-auto">
						<h2 className="section-title-h2 text-white">Your business deserves a smarter solution.</h2>
						<p className="text-lg my-5 text-white">
							Contact Witzo today and let us help you build an AI agent that takes your business performance to the next
							level.
						</p>

						<AnimatedButton href="/contact-us" variant="gradient" className="text-white">
							Talk To Us!{" "}
						</AnimatedButton>
					</div>
					<div className="w-full md:w-4/12">
						<Lottie loop animationData={VoiceAgent} play className="h-auto w-auto object-contain transition" />
					</div>
				</div>
			</div>
		</section>
	);
}
