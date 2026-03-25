"use client";
import React from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const GetACrewCtaSection = () => {
	return (
		<section className="GetACrewCtaSection pt-24 pb-32 relative overflow-hidden bg-gradient-to-b from-white to-[#F5F5F7]">
			{/* Top Animated Glowing Border */}
			<motion.div
				initial={{ scaleX: 0, opacity: 0 }}
				whileInView={{ scaleX: 1, opacity: 1 }}
				transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
				viewport={{ once: false, amount: 0.4 }}
				style={{ transformOrigin: "center" }}
				className="absolute top-0 left-0 w-full h-[2px] bg-[linear-gradient(90deg,transparent_0%,#A11CC3_25%,#F56260_60%,#F8AD9A_85%,transparent_100%)] shadow-[0_0_30px_rgba(161,28,195,0.6)] z-20"
			/>

			{/* Top Background Gradient Sweep (Radial masked) */}
			<motion.div
				initial={{ opacity: 0, y: -200 }}
				whileInView={{ opacity: 0.4, y: 0 }}
				transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
				viewport={{ once: false, amount: 0.4 }}
				className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] max-w-[1400px] h-[400px] bg-[linear-gradient(90deg,#A11CC3_0%,#F56260_44.67%,#F8AD9A_100%)] mask-[radial-gradient(ellipse_at_top,black_0%,transparent_70%)] pointer-events-none z-0"
			/>

			<div className="container relative z-10 flex flex-col items-center">
				{/* Avatars */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="mb-8"
				>
					<Image
						src={IMAGE_URLS.GROUP_IMAGE}
						alt="Team"
						height={55}
						width={200}
						className="h-auto w-auto drop-shadow-sm"
					/>
				</motion.div>

				{/* Title */}
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="text-[48px] md:text-[56px] font-medium text-black leading-[1.1] text-center mb-6"
				>
					You Don&apos;t Just Get <br className="hidden md:block" />a Platform.{" "}
					<span className="text-gradient">You Get a Crew.</span>
				</motion.h2>

				{/* Subtitle */}
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="text-[#767676] text-[16px] md:text-[18px] max-w-[600px] mx-auto text-center mb-10 leading-[1.6]"
				>
					Get guidance, onboarding support, and ongoing <br className="hidden md:block" />
					improvements as you scale your AI chatbot deployment.
				</motion.p>

				{/* Button */}
				<motion.div
					initial={{ opacity: 0, y: 20, scale: 0.95 }}
					whileInView={{ opacity: 1, y: 0, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.4 }}
					className="flex justify-center"
				>
					<Button>Chat with our Experts</Button>
				</motion.div>
			</div>
		</section>
	);
};

export default GetACrewCtaSection;
