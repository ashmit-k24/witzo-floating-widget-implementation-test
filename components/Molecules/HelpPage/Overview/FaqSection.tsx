"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FaqSection = () => (
	<section className="mb-32">
		<div className="text-center mb-16 space-y-4">
			<h2 className="text-5xl font-black text-gray-900 ">FAQ</h2>
		</div>

		<Accordion type="single" collapsible className="w-full space-y-4">
			{[
				{
					q: "How long does it take to set up WITZO?",
					a: "Most small to mid-sized websites can go live within 3 to 5 minutes, depending on page count and customization needs.",
				},
				{
					q: "Will scraping affect my website performance?",
					a: "No. Scraping occurs during setup and does not impact live website speed after deployment.",
				},
				{
					q: "Can I update the AI if I change my website content?",
					a: "Yes. You can re-scrape and retrain your agent whenever you add or modify pages.",
				},
				{
					q: "Do I need coding knowledge to embed the script?",
					a: "Basic access to your websiteâ€™s code or CMS is enough. A developer may help if you use custom frameworks or strict security policies.",
				},
				{
					q: "How do I improve answer accuracy over time?",
					a: "Review conversation logs regularly, refine training sources, and remove irrelevant pages. Early iteration significantly improves long-term performance.",
				},
			].map((item, i) => (
				<AccordionItem
					key={i}
					value={`item-${i}`}
					className="border border-gray-100 rounded-3xl bg-white shadow-sm overflow-hidden px-8 py-2"
				>
					<AccordionTrigger className="text-lg font-bold text-slate-800 hover:text-violet-600 hover:no-underline ">
						{item.q}
					</AccordionTrigger>
					<AccordionContent className="text-slate-500 leading-relaxed font-medium pb-6 pt-2">{item.a}</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	</section>
);

export default FaqSection;
