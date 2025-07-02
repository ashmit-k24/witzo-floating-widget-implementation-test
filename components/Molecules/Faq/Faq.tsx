import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Faq() {
	return (
		<section className="mt-8">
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
			<h2 className="section-title-h2 text-center mt-3">Frequently Asked Questions ?</h2>
			<Accordion
				type="single"
				collapsible
				defaultValue="item-2"
				className="w-full max-w-7xl px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 mx-auto"
			>
				<AccordionItem value="item-1">
					<AccordionTrigger className="text-2xl mt-16 font-normal">
						How much time is needed for Witzo to build a custom AI Agent for my business ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it
							offers unparalleled performance and reliability.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-2">
					<AccordionTrigger className="text-2xl font-normal">
						What technologies and frameworks do you use to build AI agents ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							At Widzo, we use cutting-edge technologies like LLMs, databases, web frameworks, cloud frameworks, AI
							frameworks, Gen AI models like Gemini, Dall-E, Llama, programming languages, and more.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-3">
					<AccordionTrigger className="text-2xl font-normal">
						Will the AI agent be customized to my unique business requirements ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
							satisfied, simply return the item in its original condition.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-4">
					<AccordionTrigger className="text-2xl font-normal">
						How do you measure the effectiveness of an AI agent after deployment ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
							satisfied, simply return the item in its original condition.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-5">
					<AccordionTrigger className="text-2xl font-normal">
						What level of involvement is required from our team during the development process ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
							satisfied, simply return the item in its original condition.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-6">
					<AccordionTrigger className="text-2xl font-normal">
						How does Widzo update and improve my AI agent after deployment ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
							satisfied, simply return the item in its original condition.
						</p>
					</AccordionContent>
				</AccordionItem>
				<AccordionItem value="item-7">
					<AccordionTrigger className="text-2xl font-normal">
						Do you offer training or documentation for using and managing the AI agent ?
					</AccordionTrigger>
					<AccordionContent className="flex flex-col gap-4 text-balance text-base font-normal">
						<p>
							We stand behind our products with a comprehensive 30-day return policy. If you&apos;re not completely
							satisfied, simply return the item in its original condition.
						</p>
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</section>
	);
}
