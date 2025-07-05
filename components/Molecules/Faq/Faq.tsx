import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
	{
		value: "item-1",
		question: "How much time is needed for Witzo to build a custom AI Agent for my business ?",
		answer: (
			<p>
				Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers
				unparalleled performance and reliability.
			</p>
		),
	},
	{
		value: "item-2",
		question: "What technologies and frameworks do you use to build AI agents ?",
		answer: (
			<p>
				At Widzo, we use cutting-edge technologies like LLMs, databases, web frameworks, cloud frameworks, AI
				frameworks, Gen AI models like Gemini, Dall-E, Llama, programming languages, and more.
			</p>
		),
	},
	{
		value: "item-3",
		question: "Will the AI agent be customized to my unique business requirements ?",
		answer: (
			<p>
				We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely satisfied,
				simply return the item in its original condition.
			</p>
		),
	},
	{
		value: "item-4",
		question: "How do you measure the effectiveness of an AI agent after deployment ?",
		answer: (
			<p>
				We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely satisfied,
				simply return the item in its original condition.
			</p>
		),
	},
	{
		value: "item-5",
		question: "What level of involvement is required from our team during the development process ?",
		answer: (
			<p>
				We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely satisfied,
				simply return the item in its original condition.
			</p>
		),
	},
	{
		value: "item-6",
		question: "How does Widzo update and improve my AI agent after deployment ?",
		answer: (
			<p>
				We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely satisfied,
				simply return the item in its original condition.
			</p>
		),
	},
	{
		value: "item-7",
		question: "Do you offer training or documentation for using and managing the AI agent ?",
		answer: (
			<p>
				We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely satisfied,
				simply return the item in its original condition.
			</p>
		),
	},
];

export default function Faq() {
	return (
		<section className="sec-padding relative">
			<div className="container">
				<p
					className="
                        text-base
                        font-semibold
                        bg-clip-text
                        uppercase
                        text-center
                        text-transparent
                        bg-[linear-gradient(0deg,#F9DAC3_-5.59%,#FE4D3A_28.89%,#BD23A1_62.71%,#7908FB_100.44%,#471791_129.71%)]
                    "
				>
					FAQ
				</p>
				<h2
					className="section-title-h2 text-center mt-3 mb-8 md:mb-14
			"
				>
					Frequently Asked Questions ?
				</h2>
				<Accordion type="single" collapsible defaultValue="item-2" className="w-full">
					{faqs.map(({ value, question, answer }) => (
						<AccordionItem className="py-2 md:py-5 px-2 md:px-3" value={value} key={value}>
							<AccordionTrigger className="text-lg cursor-pointer md:text-xl xl:text-2xl font-normal leading-[130%] text-[#1E1E1E]">
								{question}
							</AccordionTrigger>
							<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal text-[#4C4C4C]">
								{answer}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	);
}
