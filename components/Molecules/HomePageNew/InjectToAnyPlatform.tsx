"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { Plus } from "lucide-react";

const InjectToAnyPlatform = () => {
	const mainGradientText = "linear-gradient(90deg, #A11CC3 0%, #C72992 44.67%, #F56260 100%)";
	const outsideGradient = "radial-gradient(ellipse at 50% 0%, #A11CC3 0%, #F56260 40%, #F8AD9A 80%)";
	const sphereRiseDistance = 50;
	const sphereRiseViewport = { once: true, amount: 0.35 };
	const sphereRiseEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

	return (
		<section className="InjectToAnyPlatform relative pt-30 pb-20 lg:pt-40 lg:pb-50 overflow-hidden bg-white">
			{/* 1. OUTSIDE GRADIENT (COLOR SHOULD ONLY BE OUTSIDE) */}
			<motion.div
				className="absolute top-[110px] left-1/2 w-[150%] md:w-10/12 aspect-square rounded-t-full z-0 pointer-events-none"
				style={{ background: outsideGradient }}
				initial={{
					x: "-50%",
					y: 42,
					scale: 0.9,
					opacity: 0.12,
					filter: "blur(135px)",
				}}
				whileInView={{
					x: "-50%",
					y: 0,
					scale: 1,
					opacity: 0.4,
					filter: "blur(100px)",
				}}
				viewport={sphereRiseViewport}
				transition={{ duration: 1.8, ease: sphereRiseEase }}
			/>
			<div className="absolute inset-x-0 bottom-0 h-56 md:h-40 bg-gradient-to-b from-white/0 via-white/82 md:via-white/70 to-white z-10 pointer-events-none" />

			{/* 2. THE WHITE SHIELD / SPHERE (INSIDE IS PURE WHITE) */}
			<motion.div
				className="absolute top-[128px] md:top-[100px] left-1/2 w-[150%] md:w-10/12 aspect-square rounded-t-full bg-white z-10 border border-gray-100 shadow-[0_-20px_80px_rgba(0,0,0,0.03)] pointer-events-none overflow-hidden"
				initial={{ x: "-50%", y: sphereRiseDistance, opacity: 0.72 }}
				whileInView={{ x: "-50%", y: 0, opacity: 1 }}
				viewport={sphereRiseViewport}
				transition={{ duration: 1.55, ease: sphereRiseEase, delay: 0.08 }}
			>
				{/* Optional subtle inner glow for depth */}
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(161,28,195,0.01)_0%,transparent_50%)]" />
			</motion.div>

			{/* 3. THE GRADIENT ARC BORDER ON TOP OF THE SPHERE */}
			<motion.div
				className="absolute top-[128px] md:top-[100px] left-1/2 w-[150%] md:w-10/12 aspect-square rounded-t-full z-20 pointer-events-none"
				initial={{ x: "-50%", y: sphereRiseDistance, opacity: 0.78 }}
				whileInView={{ x: "-50%", y: 0, opacity: 1 }}
				viewport={sphereRiseViewport}
				transition={{ duration: 1.55, ease: sphereRiseEase, delay: 0.08 }}
			>
				<div
					className="absolute inset-0 rounded-full border-[2px] md:border-[3px] border-transparent"
					style={{
						backgroundImage: `linear-gradient(white, white), linear-gradient(to right, #A11CC3, #F56260, #F8AD9A)`,
						backgroundOrigin: "border-box",
						backgroundClip: "content-box, border-box",
						maskImage: "linear-gradient(to bottom, black 0%, black 25%, transparent 50%)",
						WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 25%, transparent 50%)",
					}}
				/>
			</motion.div>

			<div className=" relative z-30 px-4 mx-auto text-center">
				<div className="w-10/12 mx-auto mb-16 relative top-[100px]">
					<h2 className="text-[32px] md:text-[48px] lg:text-[54px] font-medium text-[#0D0D10] leading-[1.1] mb-6  ">
						Integrate AI chat agent <br /> into
						<span
							className="inline-block ml-3 mt-2"
							style={{
								background: mainGradientText,
								WebkitBackgroundClip: "text",
								backgroundClip: "text",
								WebkitTextFillColor: "transparent",
								color: "transparent",
							}}
						>
							any platform
						</span>
					</h2>
					<p className="text-[#6B6B78] inline-block text-base md:text-lg max-w-xl mx-auto font-medium">
						Deploy an AI-powered chat agent on any platform in minutes. No complexity, No limits.
					</p>

					<div className="podium-section relative mt-10 lg:mt-15 h-[220px] flex items-end justify-center">
						{/* 1. THE PEDESTAL BODY (Simplified fading background) */}
						<div className="absolute top-15">
							<Image src={IMAGE_URLS.PLATFORMS_PODIUM} width={600} height={600} alt="Inject To Any Platform" />
						</div>
						{/* 3. THE ARCHED ICONS (Static, No Hovers) */}
						<div className="flex items-end justify-center -space-x-2 md:-space-x-2 absolute top-4 z-20">
							{[
								{ name: "Webflow", icon: IMAGE_URLS.INTEGRATE_WEBFLOW, size: 28 },
								{ name: "Blogger", icon: IMAGE_URLS.INTEGRATE_BLOGGER, size: 30 },
								{ name: "WooCommerce", icon: IMAGE_URLS.INTEGRATE_WOOCOMMERCE, size: 32 },
								{ name: "Wix", icon: IMAGE_URLS.INTEGRATE_WIX, size: 30 },
								{ name: "Shopify", icon: IMAGE_URLS.INTEGRATE_SHOPIFY, size: 32, isCenter: true },
								{ name: "WordPress", icon: IMAGE_URLS.INTEGRATE_WORDPRESS, size: 32 },
								{ name: "Angular", icon: IMAGE_URLS.INTEGRATE_ANGULAR_JS, size: 30 },
								{ name: "Next js", icon: IMAGE_URLS.INTEGRATE_NEXT_JS, size: 30 },
								{ name: "Code", icon: IMAGE_URLS.INTEGRATE_CUSTOM_HTML, size: 24, isCode: true },
							].map((item, idx, arr) => {
								const centerIdx = Math.floor(arr.length / 2);
								const distanceFromCenter = Math.abs(idx - centerIdx);
								const yOffset = -Math.max(0, (centerIdx - distanceFromCenter) * 4);
								const scale = item.isCenter ? 1.2 : 1.1;

								return (
									<div key={idx} className="relative">
										{/* Static shadow on shelf */}
										<div
											className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-8 h-2 bg-black/5 blur-sm opacity-60"
											style={{ transform: `translateX(-50%) translateY(${-yOffset - 15}px)` }}
										/>

										<div
											className={`relative z-10 flex items-center justify-center bg-white rounded-full shadow-[0px_8px_32px_rgba(0,0,0,0.06)] border border-gray-50 w-11 h-11 md:w-16 md:h-16`}
											style={{
												transform: `translateY(${yOffset}px) scale(${scale})`,
											}}
										>
											{item.isCode ? (
												<span className="text-gray-500 font-bold text-lg md:text-xl">{"</>"}</span>
											) : (
												<div className="relative w-12/12 h-12/12 flex items-center justify-center">
													<Image src={item.icon || ""} alt={item.name} fill className="object-contain " />
												</div>
											)}
										</div>
									</div>
								);
							})}
						</div>

						<div className="bottom-section relative z-40 top-35">
							<div className="content">
								<p
									className="font-bold text-lg md:text-xl mb-4 tracking-tight italic"
									style={{
										background: mainGradientText,
										WebkitBackgroundClip: "text",
										backgroundClip: "text",
										WebkitTextFillColor: "transparent",
										color: "transparent",
									}}
								>
									Compatible with 120+ tools and platforms
								</p>
								<p className="text-[#8E8E9A] text-sm md:text-base max-w-md mx-auto pb-15">
									Add one simple script and start engaging visitors instantly.
								</p>
							</div>

							<Button className="create-acc-cta">
								Create account now
								<Plus size={22} />
							</Button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default InjectToAnyPlatform;
