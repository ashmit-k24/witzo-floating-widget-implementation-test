import { AccordionV2, AccordionItemV2, AccordionTriggerV2, AccordionContentV2 } from "@/components/ui/accordionv2";

export interface FaqItem {
	value: string;
	question: string;
	answer: string;
}

interface FaqProps {
	data: FaqItem[];
	customPadding?: string;
}

const Faq: React.FC<FaqProps> = ({ data, customPadding = "md:!pt-0" }) => {
	return (
		<section className={`sec-padding relative ${customPadding}`}>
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
					Frequently asked questions ?
				</h2>
				<AccordionV2 type="single" collapsible className="w-full">
					{data.map(({ value, question, answer }) => (
						<AccordionItemV2 value={value} key={value} className="my-3">
							<AccordionTriggerV2>{question}</AccordionTriggerV2>
							<AccordionContentV2>{answer}</AccordionContentV2>
						</AccordionItemV2>
					))}
				</AccordionV2>
			</div>
		</section>
	);
};

export default Faq;
