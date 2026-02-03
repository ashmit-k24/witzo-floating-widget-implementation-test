import { Button } from "@/components/ui/button";
import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { PRICING_PLANS } from "./Pricing_plan";

type PricingCardProps = {
	plan: (typeof PRICING_PLANS)[number];
};

export const PricingCard = ({ plan }: PricingCardProps) => {
	return (
		<div className="card p-6 border border-[#E8E8E8] rounded-[12px] bg-white">
			<h3 className="text-[20px] font-[700]">{plan.title}</h3>

			<span className="text-[32px] font-[700] leading-[24px] pt-3 inline-block">{plan.price}</span>

			<p className="text-[#838383] text-[12px] font-medium pt-2">{plan.duration}</p>

			<Button
				className="px-8 w-full text-black border border-[#D9ECFF] bg-[#F8F9FA] hover:bg-[#D9ECFF] transition-all duration-300 flex justify-between py-3 mt-4
    relative overflow-visible
    ease-out
    hover:-translate-y-1
    hover:border-none
    /* Gradient glow */
    before:content-['']
    before:absolute
    before:inset-x-0
    before:-bottom-[6px]
    before:h-[40px]
    before:rounded-[12px]
    before:opacity-0
    before:transition-all
    before:duration-300
    before:-z-20
    before:bg-[#D9ECFF]
    hover:before:opacity-100

    /* White button bg layer */
    after:content-['']
    after:absolute
    after:inset-0
    after:bg-[#F8F9FA]
    after:rounded-[8px]
    after:-z-10
  "
			>
				<span>{plan.cta}</span>
				<ChevronRightIcon size={14} />
			</Button>

			<hr className="bg-[#E8E8E8] mt-[18px]" />

			<div className="py-10">
				<h4 className="uppercase pb-6 text-[#646464] font-medium">Key Features:</h4>

				<ul className="space-y-5">
					{plan.features.map((feature, i) => (
						<li key={i} className="flex gap-3 items-center">
							<CheckIcon size={14} strokeWidth={4} color="#646464" />
							{feature}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};
