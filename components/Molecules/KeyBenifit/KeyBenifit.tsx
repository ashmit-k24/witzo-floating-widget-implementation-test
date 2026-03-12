import FadeInUp from "@/components/Animations/FadeInUp";
import Image from "next/image";
import React from "react";

export interface BenefitItem {
	icon: string;
	title: string;
	description: string;
}

interface KeyBenefitProps {
	data: {
		heading: string;
		features: BenefitItem[];
	};
}

const KeyBenefit: React.FC<KeyBenefitProps> = ({ data }) => {
	return (
		<>
			<section className="relative sec-padding !pb-0 z-[100] bg-VariantBlack">
				{/* <div
					className="
						right-shape w-[240px] md:w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
						absolute -left-[40%] md:-left-40 -top-36 blur-[100px]
						bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
					"
				></div> */}
				<div
					className="
						right-shape w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
						absolute -right-40 -bottom-30 blur-[100px] hidden xl:block
						bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
					"
				></div>
				<div className="container">
					<FadeInUp delay={0.4}>
						<h2
							className="section-title-h2 mb-6 md:mb-14 text-white text-center"
							dangerouslySetInnerHTML={{ __html: data.heading || "" }}
						/>
					</FadeInUp>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
						{data.features.map(({ icon, title, description }, idx) => (
							<FadeInUp key={`${title}-${idx}`} delay={0.5}>
								<div
									key={idx}
									className={`z-[100]
									bg-[url('/assets/img/FeatureSet/FeatureSet-bg.webp')]
									bg-center bg-cover
									border border-white/40
									rounded-2xl
									flex flex-col lg:flex-row gap-4 sm:gap-7 
									${description ? "items-start" : "items-center text-center"}
									relative
									py-5
									px-4 lg:px-7
									overflow-clip`}
								>
									<Image src={icon} height={100} width={100} alt={title} className="h-[50px] w-[50px] object-contain" />
									<div>
										<h3 className="text-lg lg:text-xl text-white">{title || ""}</h3>

										{description && (
											<p className="font-[300] text-[16px] leading-[150%] text-white/70 mt-3">{description || ""}</p>
										)}
									</div>
								</div>
							</FadeInUp>
						))}
					</div>
				</div>
			</section>
		</>
	);
};

export default KeyBenefit;
