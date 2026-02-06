import ShinyText from "@/components/ShinyText";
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
				<h2 className="section-title-h2 text-center mt-3 mb-8 md:mb-14">
					<ShinyText
						text="Frequently asked questions ?"
						direction="right"
						speed={2.2}
						spread={120}
						yoyo={false}
						pauseOnHover={false}
						color="#202020"
						shineColor="#8F8F8F"
						className="shiny-inline"
					/>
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

			{/* right side gradient */}

			<div
				className="
					absolute
					top-[7%] right-[-70%] md:right-[-17%]
					w-[240px] md:w-[317px]
					h-[55%]
					rotate-[180deg]
					opacity-[0.4]
					blur-[130.6px]
					-z-0
					bg-[linear-gradient(340.09deg,#F9DAC3_2.55%,#FE4D3A_24.89%,#BD23A1_46.81%,#7908FB_71.26%,#471791_90.23%)]
				"
			/>

			{/* LEFT GRADIENT */}
			<div
				className="
					absolute
					top-[7%] left-[-100%] md:left-[-24%]
					w-[417px]
					h-[55%]
					rotate-[180deg]
					opacity-[0.4]
					blur-[130px]
					-z-0
					bg-[linear-gradient(340.09deg,#F9DAC3_2.55%,#FE4D3A_24.89%,#BD23A1_46.81%,#7908FB_71.26%,#471791_90.23%)]
				"
			/>
		</section>
	);
};

export default Faq;
