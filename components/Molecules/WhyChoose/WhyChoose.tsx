import React from "react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";
import WhyChooseMobile from "./WhyChooseMobile";

const features = [
	{
		icon: IMAGE_URLS.SUPPORT_EXPENSES,
		title: (
			<>
				Saves 70% <br /> support expenses
			</>
		),
		description:
			"With Witzo's AI chat agents, your business can save up to 70% of support expenses without compromising the customer service quality or increasing your team's workload.",
	},
	{
		icon: IMAGE_URLS.CAPTURES_LEADS,
		title: (
			<>
				Captures <br />
				leads 24/7
			</>
		),
		description:
			"Witzo's AI chat agents engage visitors around the clock, ensuring you never miss a potential customer—even outside business hours.",
	},
	{
		icon: IMAGE_URLS.INCREASES_UPSELLING,
		title: (
			<>
				Increases upselling <br />
				conversion rates
			</>
		),
		description:
			"By suggesting relevant add-ons at the right moment, Witzo's agents help boost average order value and drive more revenue.",
	},
	{
		icon: IMAGE_URLS.OMNICHANNEL_PLATFORM,
		title: (
			<>
				Omnichannel platform <br />
				deployment ready
			</>
		),
		description:
			"We build and deploy AI chat agents on multiple platforms, so your customers have consistent support anytime on channels like WhatsApp, website, social media, and app.",
	},
	{
		icon: IMAGE_URLS.HANDLES_TRAFFIC,
		title: (
			<>
				Handles traffic <br />
				spikes efficiently{" "}
			</>
		),
		description:
			"Our conversational AI agent easily handles traffic spikes to your website, Instagram, or app, and helps you scale in peak business seasons without any impact on the response time or the quality.",
	},
	{
		icon: IMAGE_URLS.SEAMLESS_LIVE,
		title: (
			<>
				Seamless live <br />
				agent transfer{" "}
			</>
		),
		description:
			"We build chat AI agents that can seamlessly transfer the conversation to a live agent in your internal team with all the context and recommendations.",
	},
	{
		icon: IMAGE_URLS.CUSTOMIZABLE,
		title: (
			<>
				Customizable for <br />
				every industry{" "}
			</>
		),
		description:
			"At Witzo, we develop AI chat agents that is customized for every industry, from healthcare and e-commerce to manufacturing and banking, while complying with the industry regulations.",
	},
	{
		icon: IMAGE_URLS.REAL_TIME,
		title: (
			<>
				Real-time <br />
				performance analytics{" "}
			</>
		),
		description:
			"With live dashboards and detailed performance tracking, you can get real-time analytics of how your AI chat agents are working and also get insights into response quality, customer engagement, conversions, etc.",
	},
	{
		icon: IMAGE_URLS.DELIVERS,
		title: (
			<>
				Delivers <br />
				context-aware responses{" "}
			</>
		),
		description:
			"Our AI chat agents respond with contextual understanding, which allows them to provide accurate, natural, and quick responses to handle customer queries.",
	},
	{
		icon: IMAGE_URLS.GDPR_COMPLIANT,
		title: (
			<>
				GDPR-compliant <br />
				data security{" "}
			</>
		),
		description:
			"Witzo builds AI agents with privacy in mind. Our AI chat agent development process includes following the GDPR (General Data Protection Regulation) for encrypted interactions.",
	},
];

export default function WhyChoose() {
	const firstGridFeatures = features.slice(0, 3);
	const secondGridFeatures = features.slice(3, 7);
	const thirdGridFeatures = features.slice(7, 10);

	return (
		<section className=" why-choose relative md:overflow-hidden">
			<div
				className="
					right-shape w-[187px] h-[707px] -z-0 rotate-[45deg] opacity-[0.4]
					absolute -left-[12%] -top-[10%] md:top-[30%] blur-[100px] hidden xl:block
				 bg-[linear-gradient(180.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div
				className="
					right-shape w-[217px] h-[707px] z-0 rotate-[45deg] opacity-[0.4]
					absolute -right-[12%] top-[80%] md:top-[20%] blur-[100px] hidden xl:block
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
				"
			></div>
			<div className="container">
				<h2 className="section-title-h2 text-center mb-10">
					Why Choose Witzo <br /> for AI Chat Agent Development?
				</h2>
				<div className="hidden xl:block">
					{/* First Grid - 3 items */}
					<div
						className="
                        grid sm:grid-cols-2 md:grid-cols-3 max-w-[1100px] mx-auto mt-12
                        border-b-[1.87px] border-solid border-transparent
                        [border-image-slice:1]
                        [border-image-source:radial-gradient(42.59%_32235792.51%_at_50.05%_0%,_#000000_0%,_rgba(29,59,64,0)_100%)]
                    "
					>
						{firstGridFeatures.map((item, idx) => (
							<div key={idx} className="col group">
								<div className="relative why-choose-card h-auto lg:h-[320px] text-center px-3 lg:px-6 py-7">
									<div
										aria-hidden="true"
										className="
                                        absolute inset-y-0 right-0 w-[2px]
                                        [background-image:linear-gradient(to_top,_#000000_4.63%,_rgba(29,59,64,0)_90.62%)]
                                        group-last:hidden
                                    "
									/>
									<Image
										src={item.icon || IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS}
										height={47}
										width={47}
										alt=""
										className="h-[47px] w-[47px] mx-auto object-contain"
									/>
									<h3 className="mt-4 text-[18px] lg:text-[22px] leading-[1.2] text-midnightBlue font-nunito font-semibold">
										{item.title}
									</h3>
									<p className="mt-2 text-[#363636] text-sm lg:text-base">{item.description}</p>
								</div>
							</div>
						))}
					</div>

					{/* Second Grid - 4 items */}
					<div
						className="
                        grid sm:grid-cols-2 lg:grid-cols-4 mt-12
                        border-b-[1.87px] border-solid border-transparent
                        [border-image-slice:1]
                        [border-image-source:radial-gradient(42.59%_32235792.51%_at_50.05%_0%,_#000000_0%,_rgba(29,59,64,0)_100%)]
                    "
					>
						{secondGridFeatures.map((item, idx) => (
							<div key={idx} className="col group">
								<div className="relative why-choose-card h-[340px] text-center px-6 py-7">
									<div
										aria-hidden="true"
										className="
                                        absolute inset-y-0 right-0 w-[2px]
                                        [background-image:linear-gradient(to_top,_#000000_4.63%,_rgba(29,59,64,0)_90.62%)]
                                        group-last:hidden
                                    "
									/>
									<Image
										src={item.icon || IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS}
										height={47}
										width={47}
										alt=""
										className="h-[47px] w-[47px] mx-auto object-contain"
									/>
									<h3 className="mt-4 text-[18px] lg:text-[22px]  leading-[1.2] text-midnightBlue font-nunito font-semibold">
										{item.title}
									</h3>
									<p className="mt-2 text-[#363636] text-base">{item.description}</p>
								</div>
							</div>
						))}
					</div>

					{/* Third Grid - 3 items */}
					<div
						className="
                        grid sm:grid-cols-2 md:grid-cols-3 max-w-[1100px] mx-auto mt-12
                        border-b-[1.87px] border-solid border-transparent
                        [border-image-slice:1]
                        [border-image-source:radial-gradient(42.59%_32235792.51%_at_50.05%_0%,_#000000_0%,_rgba(29,59,64,0)_100%)]
                    "
					>
						{thirdGridFeatures.map((item, idx) => (
							<div key={idx} className="col group">
								<div className="relative why-choose-card h-auto md:h-[340px] text-center px-3 lg:px-6 py-7">
									<div
										aria-hidden="true"
										className="
                                            absolute inset-y-0 right-0 w-[2px]
                                            [background-image:linear-gradient(to_top,_#000000_4.63%,_rgba(29,59,64,0)_90.62%)]
                                            group-last:hidden
                                        "
									/>
									<Image
										src={item.icon || IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS}
										height={47}
										width={47}
										alt=""
										className="h-[47px] w-[47px] mx-auto object-contain"
									/>
									<h3 className="mt-4 text-[18px] lg:text-[22px]  leading-[1.2] text-midnightBlue font-nunito font-semibold">
										{item.title}
									</h3>
									<p className="mt-2 text-[#363636] text-sm lg:text-base">{item.description}</p>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className="block xl:hidden">
					<WhyChooseMobile />
				</div>
			</div>
		</section>
	);
}
