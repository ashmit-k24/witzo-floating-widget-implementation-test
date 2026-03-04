import React from "react";
import { Plus, ArrowUp } from "lucide-react";
import { AccordionV2, AccordionItemV2, AccordionTriggerV2, AccordionContentV2 } from "@/components/ui/accordionv2";
import { cn } from "@/lib/utils";
import FadeInUp from "@/components/Animations/FadeInUp";

const faqData = [
	{
		value: "item-1",
		question: "What is Witzo",
		answer:
			"Witzo is an advanced AI-powered platform designed to streamline business operations and enhance customer interactions through intelligent automation.",
	},
	{
		value: "item-2",
		question: "Will the AI chatbot agent be customized for buisness",
		answer:
			"Yes, our AI agents are fully customizable to align with your specific business needs, tone, and knowledge base.",
	},
	{
		value: "item-3",
		question: "Is Witzo is secure?",
		answer:
			"Absolutely. Security is our top priority. We use enterprise-grade encryption and follow industry best practices to protect your data.",
	},
	{
		value: "item-4",
		question: "Does the AI chat agent offer live agent handover ?",
		answer:
			"Yes, Witzo supports seamless handover to human agents when complex queries arise, ensuring a smooth customer experience.",
	},
	{
		value: "item-5",
		question: "Which platforms can Witzo's AI Chat agent work on ?",
		answer:
			"Witzo can be integrated with websites, mobile apps, WhatsApp, Slack, and various other messaging platforms.",
	},
	{
		value: "item-6",
		question: "Can i access witzo agent in Mobile",
		answer: "Yes, Witzo is fully responsive and can be accessed on any mobile device via web or integrated apps.",
	},
	{
		value: "item-7",
		question: "How secure is the AI chat agent ?",
		answer:
			"The AI chat agent employs multi-layered security protocols, including secure API endpoints and data anonymization.",
	},
	{
		value: "item-8",
		question: "How can I contact support?",
		answer:
			"You can reach our support team 24/7 through the dashboard, email, or our live chat feature on our website.",
	},
];

const Faq = () => {
	const leftFaqs = faqData.filter((_, idx) => idx % 2 === 0);
	const rightFaqs = faqData.filter((_, idx) => idx % 2 !== 0);

	return (
		<div className="bg-VariantBlack">
			<section className="border-t border-[#202026] text-white">
				<div className="container">
					<div className=" border-x border-[#202026] relative z-10">
						{/* Header Section */}
						<div className="grid grid-cols-1 lg:grid-cols-3 border-b border-[#202026]">
							<div className="lg:col-span-2 p-6 md:p-6 border-r border-[#202026]">
								<FadeInUp delay={0.3}>
									<h2 className="section-title-h2 !font-normal text-white">Your Questions, Answered</h2>
								</FadeInUp>
								<FadeInUp delay={0.5}>
									<p className="text-VariantGray text-[16px] mt-4">
										Find everything you need to know about Witzo, from security to supported assets.
									</p>
								</FadeInUp>
							</div>
							<div className="flex flex-col items-center justify-center lg:justify-end bg-[#08070E]">
								<div className="lg:h-[68px] border-b border-[#202026] w-full"></div>
								<div className="p-6 md:p-6 text-end">
									<FadeInUp delay={0.7}>
										<a
											href="#"
											className="group flex justify-end items-center gap-3 text-[#FFA664] text-[18px] font-medium hover:text-[#FFA664] transition-colors"
										>
											Create account now
											<ArrowUp className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
										</a>
									</FadeInUp>
								</div>
							</div>
						</div>

						{/* FAQ Grid */}
						<AccordionV2 type="single" collapsible className="w-full">
							<div className="grid grid-cols-1 xl:grid-cols-2">
								{/* Left Column */}
								<FadeInUp delay={0.9}>
									<div className="flex flex-col xl:border-r border-[#202026]">
										{leftFaqs.map((item, index) => (
											<AccordionItemV2
												key={item.value}
												value={item.value}
												className={cn(
													"border-0 border-b border-[#202026] !rounded-[0px] data-[state=open]:bg-[#0A0A0A] transition-colors ",
													index === leftFaqs.length - 1 ? "lg:border-b-0" : "",
												)}
											>
												<AccordionTriggerV2 className="py-2 hover:no-underline group [&>span]:hidden">
													<h3 className="text-base lg:text-xl !font-normal text-white group-hover:text-white group-data-[state=open]:text-white text-left">
														{item.question}
													</h3>
													<Plus className="w-6 h-6 text-[#FFA664] transition-transform duration-200 group-data-[state=open]:rotate-45" />
												</AccordionTriggerV2>
												<AccordionContentV2 className="text-VariantGray text-base">
													<p className="!pb-0 !mb-0">{item.answer}</p>
												</AccordionContentV2>
											</AccordionItemV2>
										))}
									</div>
								</FadeInUp>
								{/* Right Column */}
								<FadeInUp delay={0.9}>
									<div className="flex flex-col">
										{rightFaqs.map((item, index) => (
											<AccordionItemV2
												key={item.value}
												value={item.value}
												className={cn(
													"border-0 border-b border-[#202026] !rounded-[0px] data-[state=open]:bg-[#0A0A0A] transition-colors",
													index === rightFaqs.length - 1 ? "xl:border-b-0" : "",
												)}
											>
												<AccordionTriggerV2 className="py-2 hover:no-underline group [&>span]:hidden">
													<h3 className="text-base lg:text-xl !font-normal text-white group-hover:text-white group-data-[state=open]:text-white text-left">
														{item.question}
													</h3>
													<Plus className="w-6 h-6 text-[#FFA664] transition-transform duration-200 group-data-[state=open]:rotate-45" />
												</AccordionTriggerV2>
												<AccordionContentV2 className="text-VariantGray text-base">
													<p className="!pb-0 !mb-0">{item.answer}</p>
												</AccordionContentV2>
											</AccordionItemV2>
										))}
									</div>
								</FadeInUp>
							</div>
						</AccordionV2>
					</div>
				</div>
			</section>

			<section className="border-t border-[#202026] ">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>
		</div>
	);
};

export default Faq;
