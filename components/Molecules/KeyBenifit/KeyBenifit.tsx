import Image from "next/image";
import React from "react";

type Benefit = {
	icon: string;
	title: string;
};

type KeyBenefitProps = {
	benefits?: Benefit[];
};

export default function KeyBenefit({
	benefits = [
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "10x More Query Handling",
		},
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "Reduce Customer Support Costs by up to 70%",
		},
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "24/7 Multilingual Support",
		},
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "40% Drop in Call Center Wait Times",
		},
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "85%+ Automation Rate for repetitive queries",
		},
		{
			icon: "/assets/icons/StrugglingWithSlowSupport/Delayed Replies.svg",
			title: "3x Boost in Lead Qualification Efficiency",
		},
	],
}: KeyBenefitProps) {
	return (
		<section className="relative sec-padding z-[999] bg-white">
			<div
				className="
					right-shape w-[240px] md:w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-[40%] md:-left-40 -top-36 blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div
				className="
					right-shape w-[317px] h-[437px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -right-40 -bottom-30 blur-[100px] hidden xl:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div className="container">
				<h2 className="section-title-h2 mb-14 text-midnightBlue text-center">Key Benefits</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
					{benefits.map(({ icon, title }, idx) => (
						<div
							key={idx}
							className="
                                z-[100]
                                bg-[url('/assets/img/FeatureSet/FeatureSet-bg.webp')]
                                bg-center bg-cover
                                border border-white/40
                                rounded-2xl
                                flex gap-4 sm:gap-7 items-center
                                relative
                                pl-4 sm:pl-7
                                overflow-clip
                                h-[100px]
                            "
						>
							<Image src={icon} height={100} width={100} alt={title} className="h-[50px] w-[50px] object-contain" />
							<p className="text-lg md:text-xl text-white">{title}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
