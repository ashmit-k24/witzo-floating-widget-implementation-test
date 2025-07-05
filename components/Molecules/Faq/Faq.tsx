import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export interface FaqItem {
	value: string;
	question: string;
	answer: string;
}

interface FaqProps {
	data: FaqItem[];
}

const Faq: React.FC<FaqProps> = ({ data }) => {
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
					{data.map(({ value, question, answer }: { value: string; question: string; answer: string }) => (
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
};

export default Faq;
