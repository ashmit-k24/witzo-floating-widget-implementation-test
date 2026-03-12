"use client";

import FadeInUp from "@/components/Animations/FadeInUp";
import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import { useMediaQuery } from "react-responsive";
export default function HeroSection() {
	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

	const shiny_text = `AI Chatbot for Websites \n That Learns From Your Content`;
	const shiny_text_mobile = `AI Chatbot for Websites That Learns From Your Content`;
	return (
		<>
			<section className="HeroSection sec-padding w-full relative overflow-hidden bg-VariantBlack">
				<div className="wrapper pt-15 md:pt-4">
					<div className="container relative z-10">
						<div className="w-full">
							<FadeInUp delay={0.2}>
								<span className="mx-auto">
									<Image
										src={IMAGE_URLS.ANGRY_LOGO}
										alt="Hero Emoji"
										width={70}
										height={70}
										className="mx-auto mb-5 lg:mb-2 w-[70px] h-[70px] md:w-[70px] md:h-[70px]"
									/>
								</span>
							</FadeInUp>
							<FadeInUp delay={0.3}>
								<h1 className="sm:section-title-h1 mt-2 text-center font-[700] w-full md:w-[80%] mx-auto lg:w-full">
									<ShinyText
										text={isMobile ? shiny_text_mobile : shiny_text}
										direction="right"
										speed={2.2}
										spread={120}
										yoyo={false}
										pauseOnHover={false}
										color="#FFFFFF"
										shineColor="#8F8F8F"
										className="shiny-inline whitespace-pre-line font-medium"
									/>
								</h1>
							</FadeInUp>
							{/* <FadeInUp delay={0.3}>
							<h6 className="text-center text-white text-[20px] md:text-[24px] font-[400] w-[100%] lg:w-[68%] xl:w-[55%] mx-auto">
								More Than Chat.
							</h6>
							<h6 className="text-center text-white text-[20px] md:text-[24px] font-[400] w-[100%] lg:w-[68%] xl:w-[55%] mx-auto">
								An AI Agent Trained on Your Website.
							</h6>
							</FadeInUp> */}
							<FadeInUp delay={0.5}>
								<p className="pt-6 text-center text-white text-base md:text-[16px] font-[400] w-[100%] lg:w-[68%] xl:w-[45%] mx-auto">
									Train an AI agent on your website in minutes. Witzo learns from your website pages and documents to
									answer visitor questions automatically.
								</p>
							</FadeInUp>
							<FadeInUp delay={0.7}>
								<div className="buttons-section flex flex-wrap items-center justify-center gap-6 md:gap-7 mt-10 md:mt-16">
									<Button
										variant="premium"
										size="premium"
										className="font-medium text-base py-2 px-8"
										onClick={() => setIsAuthModalOpen(true)}
									>
										Start Free
									</Button>
									<Button variant="link" className="text-white/60 font-normal">
										<span className="pr-2">
											<Image src={IMAGE_URLS.CREDIT_CARD_LOGO} alt="Hero Section Image" width={22} height={19} />
										</span>
										No credit card required
									</Button>
								</div>
							</FadeInUp>
						</div>

						<div className="w-full mt-[70px] md:mt-[160px] relative">
							{/* Main Glow Aura */}
							<motion.div
								initial={{ scaleX: 0, opacity: 0 }}
								animate={{ scaleX: 1, opacity: 1 }}
								transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
								className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] h-[40px] bg-[#D946EF]/45 blur-[45px] z-20 origin-center"
							></motion.div>

							{/* Secondary Glow (more concentrated) */}
							<motion.div
								initial={{ scaleX: 0, opacity: 0 }}
								animate={{ scaleX: 1, opacity: 1 }}
								transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
								className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-[90%] md:w-[65%] h-[15px] bg-[#D946EF]/40 blur-[12px] z-10 origin-center"
							></motion.div>

							{/* The "Hot" Edge Line */}
							<motion.div
								initial={{ width: 0, opacity: 0 }}
								animate={{ width: "40%", opacity: 0.9 }}
								transition={{ duration: 1, delay: 1.2, ease: "circOut" }}
								className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent z-30"
							></motion.div>
							<motion.div
								initial={{ width: 0, opacity: 0 }}
								animate={{ width: "55%", opacity: 1 }}
								transition={{ duration: 1, delay: 1.2, ease: "circOut" }}
								className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#D946EF] to-transparent shadow-[0_0_10px_rgba(217,70,239,1)] z-20"
							></motion.div>
							<Image
								src={IMAGE_URLS.HERO_SECTION}
								alt="Dashboard Image"
								width={1184}
								height={728}
								className="mx-auto w-full h-auto object-contain relative z-10"
							/>
							{/* Bottom Overlay Fade */}
							{/* <div className="absolute -bottom-0 left-0 right-0 h-[40px] md:h-[400px] bg-gradient-to-t from-VariantBlack via-VariantBlack/40 to-transparent z-20" /> */}
						</div>
					</div>
				</div>
			</section>

			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</>
	);
}
