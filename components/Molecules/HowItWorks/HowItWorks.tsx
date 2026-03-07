"use client";
import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import React from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { IMAGE_URLS } from "@/constants/images.constants";
import FadeInUp from "@/components/Animations/FadeInUp";
import { useState } from "react";

interface StepCardProps {
	number: number;
	title: string;
	description: string;
	image: string;
	bgImage: string;
}

const StepCard: React.FC<StepCardProps> = ({ number, title, description, image, bgImage }) => {
	return (
		<div
			className="border-r last:border-r-0 border-[#202026] flex flex-col h-full group"
			style={{ backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
		>
			<div className="mb-3 xl:mb-10 relative">
				<FadeInUp delay={0.3}>
					<div
						className="w-[20px] lg:w-[30px] h-[20px] lg:h-[30px] absolute top-3 lg:top-4 left-4 rounded-full flex items-center justify-center text-[12px] lg:text-sm text-white font-medium z-10"
						style={{
							background:
								"linear-gradient(#1A1A1E, #1A1A1E) padding-box, conic-gradient(from 102.21deg at 52.75% 38.75%, rgba(249, 249, 249, 0.5) -32.95deg, rgba(64, 64, 64, 0.5) 10.52deg, rgba(64, 64, 64, 0.35) 32.12deg, rgba(255, 255, 255, 0.5) 60.28deg, rgba(255, 255, 255, 0.5) 107.79deg, rgba(64, 64, 64, 0.35) 187.59deg, #F9F9F9 207.58deg, rgba(255, 255, 255, 0.5) 287.31deg, rgba(249, 249, 249, 0.5) 327.05deg, rgba(64, 64, 64, 0.5) 370.52deg) border-box",
							border: "1px solid transparent",
							boxShadow:
								"-1px 3px 6px 0px #00000014, -3px 11px 11px 0px #00000012, -7px 24px 15px 0px #0000000A, -13px 43px 18px 0px #00000003, -20px 68px 20px 0px #00000000",
							backdropFilter: "blur(15px)",
						}}
					>
						{number}
					</div>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					<div className="flex justify-center items-center xl:min-h-[240px]">
						<div className="relative w-full xl:h-[270px] rounded-xl overflow-hidden shadow-2xl transition-all duration-500">
							<Image src={image} alt={title} height={270} width={394} className="object-contain" />
						</div>
					</div>
				</FadeInUp>
			</div>
			<div className="xl:mt-auto p-3 lg:p-6">
				<FadeInUp delay={0.7}>
					<h3 className="text-[18px] lg:text-[20px] text-white font-medium mb-4">{title}</h3>
				</FadeInUp>
				<FadeInUp delay={0.9}>
					<p className="text-[14px] lg:text-[16px] text-VariantGray leading-[1.6]">{description}</p>
				</FadeInUp>
			</div>
		</div>
	);
};

const HowItWorks: React.FC = () => {
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
	const steps = [
		{
			number: 1,
			title: "Let’s Train Your Agent",
			description: "Add your website link so our agent learns from your public pages.",
			image: IMAGE_URLS.LET_TRAIN_YOUR_AGENT,
			bgImage: IMAGE_URLS.SHAPE_1,
		},
		{
			number: 2,
			title: "Customize the widgets",
			description: "Adjust size, placement, colors, and assistant branding.",
			image: IMAGE_URLS.CUSTOMIZE_THE_WIDGETS,
			bgImage: IMAGE_URLS.SHAPE_2,
		},
		{
			number: 3,
			title: "Get your Embed Code",
			description: "Paste the script into your website and your AI chatbot goes live instantly.",
			image: IMAGE_URLS.GET_YOUR_EMBED_CODE,
			bgImage: IMAGE_URLS.SHAPE_3,
		},
	];

	return (
		<>
			<section className="bg-VariantBlack">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>
			<section className="bg-VariantBlack border-y border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						{/* Top Header Section */}
						<div className="grid grid-cols-1 lg:grid-cols-3 border-b border-[#202026]">
							<div className="lg:col-span-2 p-3 md:p-6 border-r border-[#202026]">
								<FadeInUp delay={0.3}>
									<h2 className="section-title-h2 text-white">How It Works</h2>
								</FadeInUp>
								<FadeInUp delay={0.5}>
									<p className="text-VariantGray text-[18px] max-w-[593px] mt-4">
										A simple process to launch your AI chatbot.
									</p>
								</FadeInUp>
							</div>
							<div className="flex flex-col items-center justify-center lg:justify-end bg-[#08070E]">
								<div className="lg:h-[92px] border-b border-[#202026] w-full"></div>
								<div className="p-6 md:p-6 text-end">
									<FadeInUp delay={0.7}>
										<button
											type="button"
											onClick={() => setIsAuthModalOpen(true)}
											className="group flex justify-end items-center gap-3 text-[#FFA664] text-[18px] font-medium hover:text-[#FFA664] transition-colors"
										>
											Create account now
											<ArrowUp className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
										</button>
									</FadeInUp>
								</div>
							</div>
						</div>

						{/* Steps Grid Section */}
						<div className="grid grid-cols-1 md:grid-cols-3">
							{steps.map((step) => (
								<StepCard
									key={step.number}
									number={step.number}
									title={step.title}
									description={step.description}
									image={step.image}
									bgImage={step.bgImage}
								/>
							))}
						</div>
					</div>
				</div>
			</section>
			<section className="bg-VariantBlack">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>
			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</>
	);
};

export default HowItWorks;
