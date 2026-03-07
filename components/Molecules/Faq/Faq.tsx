import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import React, { useState } from "react";
import { Plus, ArrowUp } from "lucide-react";
import { AccordionV2, AccordionItemV2, AccordionTriggerV2, AccordionContentV2 } from "@/components/ui/accordionv2";
import { cn } from "@/lib/utils";
import FadeInUp from "@/components/Animations/FadeInUp";

const faqData = [
	{
		value: "item-1",
		question: "What is Witzo?",
		answer:
			"Witzo is an AI-powered chatbot platform that learns from your website content and uploaded documents to answer visitor questions automatically. It helps businesses automate customer interactions and capture leads.",
	},
	{
		value: "item-2",
		question: "How does Witzo work?",
		answer:
			"You add your website URL, and Witzo crawls your public pages to build a knowledge base. You can customize the widget, copy the embed code, and deploy the AI chatbot on your website.",
	},
	{
		value: "item-3",
		question: "Can I control which pages the AI learns from?",
		answer: "Yes. After crawling, you can choose which pages to include in training and remove any unwanted URLs.",
	},
	{
		value: "item-4",
		question: "Can I upload documents for additional training?",
		answer: "Yes. You can upload PDF, DOC, DOCX, CSV, XLS, XLSX, and TXT files to expand the AI knowledge base.",
	},
	{
		value: "item-5",
		question: "Is Witzo secure?",
		answer:
			"Witzo uses security headers, request validation, and domain controls to protect your data and conversations.",
	},
	{
		value: "item-6",
		question: "Which platforms does Witzo support?",
		answer: "Witzo works on WordPress, Shopify, WooCommerce, Wix, Squarespace, Next.js, and custom HTML websites.",
	},
	{
		value: "item-7",
		question: "Does Witzo support human handoff?",
		answer: "Yes. The AI chatbot can transfer conversations to your team when human assistance is required.",
	},
	{
		value: "item-8",
		question: "Can I customize the AI chatbot?",
		answer:
			"Yes. You can customize widget colors, assistant name, welcome message, and placement to match your website branding.",
	},
	{
		value: "item-9",
		question: "Can I retrain the AI later?",
		answer: "Yes. You can retrain the AI whenever your website content or documents are updated.",
	},
	{
		value: "item-10",
		question: "Do I need technical knowledge to install Witzo?",
		answer: "No. Installation requires copying and pasting a script into your website.",
	},
];

const Faq = () => {
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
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
			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />
		</div>
	);
};

export default Faq;
