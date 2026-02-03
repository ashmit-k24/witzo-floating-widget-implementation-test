import { CheckIcon, ChevronRightIcon } from "lucide-react";
import { PricingCardProps } from "./Pricing_plan";
import { Button } from "@/components/ui/button";

export const FeaturedPricingCard = ({ plan }: PricingCardProps) => {
	return (
		<div className="card p-6 rounded-[16px] text-white overflow-hidden bg-[#202020] relative z-0">
			{/* Header */}
			<div className="flex items-center gap-4 mb-2">
				<h3 className="text-[20px] font-[700]">{plan.title}</h3>
				<div className="inline-block text-[10px] font-bold bg-white text-black px-3 py-1 rounded-[4px]">POPULAR</div>
			</div>

			{/* Price */}
			<span className="text-[32px] font-[700] leading-[24px] pt-3 inline-block">{plan.price}</span>

			<p className="text-[#9A9A9A] text-[12px] font-medium pt-2">{plan.duration}</p>

			{/* CTA */}
			<Button
				className="
                bg-white  text-black
    relative overflow-visible
    px-8 w-full
    flex justify-between py-3 mt-4

    transition-all duration-300 ease-out
    hover:-translate-y-1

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
    before:bg-[linear-gradient(270deg,#F9DAC3_-8.37%,#FE4D3A_19.24%,#BD23A1_46.34%,#7908FB_76.55%,#471791_100%)]

    hover:before:opacity-100

    /* White button bg layer */
    after:content-['']
    after:absolute
    after:inset-0
    after:bg-white
    after:rounded-[10px]
    after:-z-10
  "
			>
				{/* Content above everything */}
				<span className="relative z-10 text-black">{plan.cta}</span>
				<ChevronRightIcon size={14} className="relative z-10 text-black" />
			</Button>

			<hr className="bg-[#2E2E2E] mt-[18px]" />

			{/* Features */}
			<div className="pt-8 pb-2">
				<h4 className="uppercase pb-6 text-white font-medium">Key Features:</h4>

				<ul className="space-y-5">
					{plan.features.map((feature, i) => (
						<li key={i} className="flex gap-3 items-center text-[#E5E5E5]">
							<CheckIcon size={14} strokeWidth={4} color="#7908FB" />
							{feature}
						</li>
					))}
				</ul>
			</div>

			<div className="absolute bottom-0 -z-10 -right-[20%] bg-[linear-gradient(340.09deg,#F9DAC3_2.55%,#FE4D3A_24.89%,#BD23A1_46.81%,#7908FB_71.26%,#471791_90.23%)] w-full h-[250px] rounded-[10%] rotate-[138deg] blur-[100px] opacity-50"></div>
		</div>
	);
};
