"use client";
import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
	{
		q: "What is Witzo?",
		a: "Witzo is an AI-powered chatbot platform that learns from your website content and uploaded documents to answer visitor questions automatically. It helps businesses automate customer interactions and capture leads.",
	},
	{
		q: "Can I control which pages the AI learns from?",
		a: "Yes. After crawling, you can choose which pages to include in training and remove any unwanted URLs.",
	},
	{
		q: "Is Witzo secure?",
		a: "Witzo uses security headers, request validation, and domain controls to protect your data and conversations.",
	},
	{
		q: "Does Witzo support human handoff?",
		a: "Yes. The AI chatbot can transfer conversations to your team when human assistance is required.",
	},
	{
		q: "Can I retrain the AI later?",
		a: "Yes. You can retrain the AI whenever your website content or documents are updated.",
	},
	{
		q: "How does Witzo work?",
		a: "You add your website URL, and Witzo crawls your public pages to build a knowledge base. You can customize the widget, copy the embed code, and deploy the AI chatbot on your website.",
	},
];

const containerVariants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const FAQSection = () => {
	return (
		<section className="FAQSection py-10 bg-[linear-gradient(180deg,#000_60%,#101010_100%)] overflow-hidden">
			<div className="container">
				{/* Outer single accordion — heading collapses/expands all Q&As */}
				<Accordion type="single" collapsible defaultValue="faq-main" className="w-full">
					<AccordionItem
						value="faq-main"
						className="!bg-transparent !shadow-none !rounded-none !border-0 !mt-0 !px-0 !py-0 border-b border-white/10"
					>
						{/* Outer trigger */}
						<AccordionTrigger className="hover:no-underline py-8 w-full flex-col items-center justify-center gap-3 [&>svg]:hidden [&>div:last-of-type]:hidden group">
							<div className="flex items-center gap-3 justify-center w-full">
								<span className="text-white text-[28px] lg:text-[30px] font-semibold tracking-tight mb-5">
									Your Questions, Answered
								</span>
								<svg
									className="w-6 h-6 -translate-y-2 shrink-0 text-white/60 transition-transform duration-300 group-data-[state=open]:rotate-180"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M18 15l-6-6-6 6" />
								</svg>
							</div>
							<p className="text-white/70 text-[15px] md:text-[16px] font-normal mt-1 max-w-[520px] text-center">
								Find everything you need to know about Witzo, from security to supported assets.
							</p>
						</AccordionTrigger>

						{/* Outer content — all Q&As visible, no inner accordion */}
						<AccordionContent className="!pt-0">
							<motion.div
								variants={containerVariants}
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.1 }}
								className="mt-4"
							>
								{faqs.map((faq, i) => (
									<motion.div key={i} variants={itemVariants} className="py-7.5">
										<h3 className="text-white/90 text-[17px] md:text-[19px] font-semibold mb-7.5">{faq.q}</h3>
										<p className="text-white/50 text-[14px] md:text-[15px] leading-[1.75]">{faq.a}</p>
									</motion.div>
								))}
							</motion.div>
						</AccordionContent>
					</AccordionItem>
				</Accordion>
			</div>
		</section>
	);
};

export default FAQSection;
