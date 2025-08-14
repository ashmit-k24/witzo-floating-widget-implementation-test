import { IMAGE_URLS } from "@/constants/images.constants";
import Image from "next/image";
import React from "react";

const SERVICES = [
	{
		image: IMAGE_URLS.CUSTOMER_SUPPORT,
		title: (
			<>
				24/7 <br /> Customer support
			</>
		),
		description:
			"Our AI agents improve your customer experience by providing real-time AI chat support for customers on your website, WhatsApp, or app.",
	},
	{
		image: IMAGE_URLS.TURN_WEBSITE_VISITORS,
		title: (
			<>
				Turn website visitors <br /> into qualified leads
			</>
		),
		description:
			"Witzo builds AI agents that automatically turn website visitors into qualified leads and send high-intent leads to your sales teams.",
	},
	{
		image: IMAGE_URLS.AUTOMATE_REPETITIVE_TASKS,
		title: (
			<>
				Automate <br /> repetitive tasks
			</>
		),
		description:
			"Improves team efficiency and saves time by automating routine tasks, like handling common queries, filling forms, bookings, and more.",
	},
	{
		image: IMAGE_URLS.SMART_FOLLOW_UPS,
		title: (
			<>
				Smart follow-ups to <br /> drive conversions
			</>
		),
		description:
			"AI agents from Witzo help in following up with leads and suggesting the right products with AI-driven recommendations.",
	},
	{
		image: IMAGE_URLS.MULTILINGUAL_SUPPORT,
		title: (
			<>
				Multilingual support <br /> for customers
			</>
		),
		description:
			"Have a business with global customers? Our AI agents easily understand and speak to your customers with multilingual and translation support.",
	},
	{
		image: IMAGE_URLS.HUMAN_ESCALATION,
		title: (
			<>
				Human escalation <br /> when needed
			</>
		),
		description:
			"Witzo’s AI agents are trained on multiple algorithms to identify complex inquiries and pass them on to your customer support team with full context.",
	},
	{
		image: IMAGE_URLS.LEARN_IMPROVE,
		title: (
			<>
				Learn & improve with <br /> every conversation
			</>
		),
		description:
			"The more your customers interact with our AI agents, the more personalized suggestions are provided to them using behavioral learning.",
	},
	{
		image: IMAGE_URLS.USEFUL_IN_ANY_INDUSTRY,
		title: (
			<>
				Useful in <br /> any industry
			</>
		),
		description:
			"Whether you run a clinic, e-commerce store, HR firm, or a SaaS business, our domain-specific AI agents adapt to your industry workflows.",
	},
];

export default function Service() {
	return (
		<section className="sec-padding relative">
			<div
				className="
				right-shape
				absolute
				-left-[40%] md:left-[45%] -top-[10%] md:-top-[30%]
				w-[200px] md:w-[317px] h-[437px]
				-z-1 rotate-[70deg]

				opacity-40
				blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
			"
			></div>

			<div
				className="
				right-shape
				absolute
				left-[-15%] -bottom-[14%] md:-bottom-[34%]
				w-[317px] h-[437px]
				-z-1 rotate-[70deg]
				
				opacity-30 md:opacity-40
				blur-[100px]
				bg-[linear-gradient(340.09deg,_#F9DAC3_2.55%,_#FE4D3A_24.89%,_#BD23A1_46.81%,_#7908FB_71.26%,_#471791_90.23%)]
			"
			></div>

			<div className="container">
				{/* <p
					className="
                    text-center
                        text-base
                        font-semibold
                        bg-clip-text
                        uppercase
                        text-transparent
                        bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
                    "
				>
					Our services
				</p> */}

				<h2 className="section-title-h2 max-w-[741px] mx-auto text-center mt-5">
					What our AI agents can do for your business growth
				</h2>

				<div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10 lg:mt-16">
					{SERVICES.map((service, idx) => (
						<div
							key={idx}
							className="col border-2 border-[#D7D7D7] backdrop-blur-[28.2px] px-[14px] py-4 rounded-[20px]"
						>
							<Image
								src={service.image}
								height={53}
								width={53}
								alt=""
								className="md:ml-auto mb-6 md:mb-3 w-[53px] h-[53px] object-contain"
							/>
							<h3 className="text-midnightBlue text-xl font-semibold font-nunito leading-[23px]">{service.title}</h3>
							<p className="text-content-body-text text-base mt-[6px]">{service.description}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
