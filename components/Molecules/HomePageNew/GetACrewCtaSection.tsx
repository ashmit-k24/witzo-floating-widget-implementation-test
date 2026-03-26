"use client";
import React from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const crewItems = [
	{
		src: IMAGE_URLS.WITZO_LOGO_CTA,
		alt: "Witzo logo",
		initialX: -24,
		finalX: -34,
		initialScale: 0.88,
		finalRotate: 0,
		size: "h-[60px] w-[60px]",
		zIndex: "z-30",
	},
	{
		src: IMAGE_URLS.WITZO_AVATAR_1,
		alt: "Crew member 1",
		initialX: 26,
		finalX: 6,
		initialScale: 0.92,
		finalRotate: -6,
		size: "h-[54px] w-[54px]",
		zIndex: "z-10",
	},
	{
		src: IMAGE_URLS.WITZO_AVATAR_2,
		alt: "Crew member 2",
		initialX: 84,
		finalX: 44,
		initialScale: 0.92,
		finalRotate: 6,
		size: "h-[54px] w-[54px]",
		zIndex: "z-20",
	},
];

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
				viewport={{ once: true, amount: 0.4 }}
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
					<div className="relative h-[64px] w-[220px]">
						{crewItems.map((item, index) => (
							<motion.div
								key={item.alt}
								initial={{ opacity: 0, x: item.initialX, scale: item.initialScale, rotate: 0 }}
								whileInView={{
									opacity: 1,
									x: item.finalX,
									scale: 1,
									rotate: item.finalRotate,
								}}
								viewport={{ once: true }}
								transition={{
									duration: index === 0 ? 0.52 : 0.82,
									delay: index === 0 ? 0 : index === 1 ? 0.18 : 0.26,
									ease: [0.22, 1, 0.36, 1],
								}}
								className={`absolute left-1/2 top-1/2 ${item.zIndex} -translate-x-1/2 -translate-y-1/2`}
							>
								<div
									className={`${item.size} overflow-hidden rounded-full border-2 border-white bg-white shadow-[0_10px_35px_rgba(0,0,0,0.08)]`}
								>
									<Image src={item.src} alt={item.alt} width={60} height={60} className="h-full w-full object-cover" />
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>

				{/* Title */}
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="text-[28px] sm:text-[48px] md:text-[56px] font-medium text-black leading-[1.1] text-center mb-6"
				>
					It’s not just a platform, it’s a team <br className="hidden md:block" />
					<span className="text-gradient">working as your partner</span>
				</motion.h2>

				{/* Subtitle */}
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="text-[#767676] text-[16px] md:text-[18px] max-w-[600px] mx-auto text-center mb-10 leading-[1.6]"
				>
					Get guidance, onboarding support, and ongoing improvements as you scale your AI chat agent deployment.
				</motion.p>

				{/* Button */}
				<motion.div
					initial={{ opacity: 0, y: 20, scale: 0.95 }}
					whileInView={{ opacity: 1, y: 0, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.4 }}
					className="flex justify-center"
				>
					<Link href={"/contact-us"}>
						<Button className="mt-10">Chat with Experts</Button>
					</Link>
				</motion.div>
			</div>
		</section>
	);
};

export default GetACrewCtaSection;
