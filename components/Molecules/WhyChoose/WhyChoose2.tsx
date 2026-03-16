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
			className={`p-6 md:border-r border-b-[1px] border-[#202026] h-full ${
				index % 2 === 0 ? "md:border-l border-b-0 " : "  "
			} ${index % 3 === 0 ? "xl:border-l" : "xl:border-l-0"}`}
		>
			<FadeInUp delay={0.4}>
				<div className="w-20 h-20 rounded-full border border-[#303036] flex items-center justify-center mb-8 bg-[#0C0C12] relative group">
					<div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
					<Image src={icon} alt={title} width={50} height={50} className="object-contain brightness-0 invert" />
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
	return (
		<section className="bg-VariantBlack">
			<div className="container">
				<FadeInUp delay={0.3}>
					<h2
						className="text-center section-title-h2 text-white"
						dangerouslySetInnerHTML={{ __html: data.Heading || "" }}
					/>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					<p className="text-center text-VariantGray mt-3 mx-auto text-base">
						Benefits designed to provide a secure, scalable, and efficient AI experience.
					</p>
				</FadeInUp>
			</div>

			<div className="w-full border-y border-[#202026] mt-10 md:mt-16 bg-[#08070E]">
				<div className="container">
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
						{data.card.map((feature, index) => (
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
