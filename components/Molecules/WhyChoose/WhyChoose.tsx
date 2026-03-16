"use client";
import FadeInUp from "@/components/Animations/FadeInUp";
import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

interface BenefitCardProps {
	title: string;
	description: string;
	icon: string;
	index: number;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ title, description, icon, index }) => {
	return (
		<div
			className={`p-5 md:border-r border-b-[1px] border-[#202026] h-full ${
				index % 2 === 0 ? "md:border-l" : ""
			} ${index % 4 === 0 ? "xl:border-l" : "xl:border-l-0"}`}
		>
			<FadeInUp delay={0.4}>
				<div className="w-16 h-16 rounded-full border border-[#303036] flex items-center justify-center mb-8 bg-[#0C0C12] relative group">
					<div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
					<Image src={icon} alt={title} width={28} height={28} className="object-contain" />
				</div>
			</FadeInUp>
			<FadeInUp delay={0.6}>
				<h3 className="text-[20px] text-white font-normal mb-2">{title}</h3>
			</FadeInUp>
			<FadeInUp delay={0.8}>
				<p className="text-VariantGray text-[16px] leading-[1.6] !mb-0">{description}</p>
			</FadeInUp>
		</div>
	);
};

interface WhyChooseProps {
	data: {
		Heading: string;
		card: { title: string; description: string; icon?: string }[];
	};
	customPadding?: string;
}

const WhyChoose: React.FC<WhyChooseProps> = ({ data }) => {
	const features =
		data.card.length > 0
			? data.card
			: [
					{
						title: "Smart Automation",
						description: "Automates repetitive customer questions using AI trained on your website content.",
						icon: IMAGE_URLS.SMART_AUTOMATION,
					},
					{
						title: "24/7 Customer Engagement",
						description: "Respond to visitor queries instantly and capture inquiries anytime.",
						icon: IMAGE_URLS.CUSTOMER_ENGAGEMENT,
					},
					{
						title: "Cost-Effective Growth",
						description: "Reduce support workload while improving response speed and efficiency.",
						icon: IMAGE_URLS.COST_EFFECTIVE_GROWTH,
					},
					{
						title: "Scalable & Customizable",
						description: "Customize branding, assistant name, and widget design to match your business.",
						icon: IMAGE_URLS.SCALABLE_CUSTOMIZABLE,
					},
				];

	return (
		<section className="bg-VariantBlack -mt-2">
			<div className="container">
				<FadeInUp delay={0.3}>
					<h2 className="section-title-h2 text-white font-medium text-center mb-4">Why Choose Witzo?</h2>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					<p className="text-center text-VariantGray max-w-[400px] mx-auto text-base">
						Benefits designed to provide a secure, scalable, and efficient AI experience.
					</p>
				</FadeInUp>
			</div>

			<div className="w-full border-y border-[#202026] mt-10 md:mt-16 bg-[#08070E]">
				<div className="container">
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
						{features.map((feature, index) => (
							<BenefitCard
								key={index}
								index={index}
								title={feature.title}
								description={feature.description}
								icon={feature.icon || IMAGE_URLS.SMART_AUTOMATION}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhyChoose;
