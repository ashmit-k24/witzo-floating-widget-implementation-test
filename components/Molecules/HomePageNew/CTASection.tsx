"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";

const CTASection = () => {
	const imgRef = useRef<HTMLDivElement>(null);

	// 3D tilt logic with spring physics
	const rawX = useMotionValue(0);
	const rawY = useMotionValue(0);
	const x = useSpring(rawX, { stiffness: 300, damping: 35, mass: 1 });
	const y = useSpring(rawY, { stiffness: 300, damping: 35, mass: 1 });
	const rotateX = useTransform(y, [-80, 80], [14, -14]);
	const rotateY = useTransform(x, [-80, 80], [-14, 14]);
	const shadowX = useTransform(x, [-80, 80], [-20, 20]);
	const shadowY = useTransform(y, [-80, 80], [-20, 20]);

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const rect = imgRef.current?.getBoundingClientRect();
		if (!rect) return;
		rawX.set(e.clientX - rect.left - rect.width / 2);
		rawY.set(e.clientY - rect.top - rect.height / 2);
	};

	const handleMouseLeave = () => {
		rawX.set(0);
		rawY.set(0);
	};

	return (
		<section
			className="CTASection sec-padding relative bg-white overflow-hidden"
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
		>
			{/* ── Gradient Border Frame (pure divs, no border css) ── */}
			<div
				className="absolute top-3 sm:top-20 left-0 right-0 h-[1px] opacity-30"
				style={{
					background: "linear-gradient(90deg, #A11CC3 0%, #F56260 100%)",
				}}
			/>

			<div
				className="absolute bottom-0 sm:bottom-20 left-0 right-0 h-[1px] opacity-0 md:opacity-30"
				style={{
					background: "linear-gradient(90deg, #A11CC3 0%, #F56260 100%)",
				}}
			/>
			<div
				className="absolute top-0 bottom-0 left-2 md:left-[max(--spacing(8),calc((100%-1280px)/2))] w-[1px] opacity-30"
				style={{
					background: "linear-gradient(180deg, transparent 0%, #A11CC3 20%, #F56260 100%)",
				}}
			/>

			{/* Center vertical divider */}
			<div
				className="absolute top-0 bottom-0 right-2 md:left-1/2 w-px opacity-30"
				style={{
					background: "linear-gradient(180deg, transparent 0%, #A11CC3 20%, #F56260 100%)",
				}}
			/>

			{/* ── Subtle radial glow ── */}
			<div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(161,28,195,0.06),transparent)] pointer-events-none" />

			<div className="container relative z-10">
				<div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0 min-h-[420px]">
					{/* LEFT – 3D tilt logo */}
					<div
						ref={imgRef}
						className="flex-1 flex items-center justify-center h-full py-10 lg:py-16"
						style={{ perspective: 1000 }}
					>
						<motion.div
							style={{
								rotateX,
								rotateY,
								transformStyle: "preserve-3d",
								filter: useTransform(
									[shadowX, shadowY],
									([sx, sy]) => `drop-shadow(${sx}px ${sy}px 40px rgba(161,28,195,0.25))`,
								),
							}}
							initial={{ opacity: 0, scale: 0.85 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
							className="cursor-none"
						>
							<Image
								src={IMAGE_URLS.WITZO_CTA_LOGO}
								alt="Witzo AI Chat agent"
								width={280}
								height={280}
								className="w-[200px] md:w-[260px] lg:w-[300px] h-auto select-none"
								draggable={false}
							/>
						</motion.div>
					</div>

					{/* RIGHT – Content */}
					<div className="flex-1 flex flex-col items-start justify-center lg:pl-16 xl:pl-24 py-10 lg:py-16">
						{/* Headline */}
						<motion.h2
							initial={{ opacity: 0, y: 24 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
							className="text-[28px] sm:text-[40px] md:text-[48px] lg:text-[56px] font-medium text-black leading-[1.1] mb-7.5"
						>
							Best{" "}
							<span className="relative inline-block">
								{/* Star pinned above the letter I */}
								<Image
									src={IMAGE_URLS.WITZO_STAR}
									alt="star"
									width={20}
									height={20}
									className="absolute -top-7 -right-1 w-10 h-10 pointer-events-none"
								/>
								AI
							</span>{" "}
							chat agent
							<br />
							platform for
							<br />
							<span className="text-gradient">modern businesses</span>
						</motion.h2>

						{/* Description */}
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: 0.2 }}
							className="text-black/60 text-[16px] leading-[1.7] max-w-[400px]"
						>
							Deploy AI automation trained on your own content. Engage visitors, Capture leads, Automate support.
						</motion.p>

						{/* CTA Button */}
						<motion.div
							initial={{ opacity: 0, y: 16, scale: 0.95 }}
							whileInView={{ opacity: 1, y: 0, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: 0.35 }}
						>
							<Link
								href="/signup"
								className="inline-flex starSweepHover mt-10 items-center px-6 py-3 rounded-full font-semibold text-[16px] text-white bg-brand-gradient "
							>
								Try For Free
							</Link>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default CTASection;
