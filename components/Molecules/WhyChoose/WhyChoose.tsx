"use client";
import React from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import FadeInUp from "@/components/Animations/FadeInUp";

interface BenefitCardProps {
	title: string;
	description: string;
	icon: string;
	index: number;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ title, description, icon, index }) => {
	return (
		<div
			className={`p-5 md:border-r last:border-b-0 md:first:border-l border-b-[1px] xl:border-b-[0] border-[#202026] h-full ${
				index === 2 ? "md:border-l md:border-b-0 xl:border-l-0" : ""
			}`}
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
		card: { title: string; description: string; iconType?: string }[];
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
						description: "Automates repetitive tasks and streamlines workflows to boost productivity.",
						iconType: IMAGE_URLS.SMART_AUTOMATION,
					},
					{
						title: "24/7 Customer Engagement",
						description: "AI chat & voice agents capture leads and support customers anytime, anywhere.",
						iconType: IMAGE_URLS.CUSTOMER_ENGAGEMENT,
					},
					{
						title: "Cost-Effective Growth",
						description: "Reduces operational costs while increasing conversions and sales.",
						iconType: IMAGE_URLS.COST_EFFECTIVE_GROWTH,
					},
					{
						title: "Scalable & Customizable",
						description: "Tailored AI solutions that grow with your business across industries.",
						iconType: IMAGE_URLS.SCALABLE_CUSTOMIZABLE,
					},
				];

	return (
		<section className="bg-VariantBlack -mt-2">
			<div className="container">
				<FadeInUp delay={0.3}>
					<h2 className="section-title-h2 text-white font-medium text-center mb-4">Why Choose Witzo ?</h2>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					<p className="text-center text-VariantGray max-w-[400px] mx-auto text-base">
						Benefits designed to provide a seamless, secure, and accessible experience for all users.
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
								icon={feature.iconType || IMAGE_URLS.SMART_AUTOMATION}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhyChoose;
