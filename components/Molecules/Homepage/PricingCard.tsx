import { Button } from "@/components/ui/button";
import { CheckIcon, MoveUpRight } from "lucide-react";
import { PricingCardProps } from "./Pricing_plan";
import FadeInUp from "@/components/Animations/FadeInUp";
import Link from "next/link";

export const PricingCard = ({ plan }: PricingCardProps) => {
	const isEnterprise = plan.id === "enterprise";

	return (
		<div
			className={`relative group p-3 lg:p-5 border border-b-0 border-[#202026] flex flex-col h-full transition-all duration-300 ${
				plan.isPopular ? "" : ""
			}`}
		>
			{plan.isPopular && (
				<div className="absolute top-4 right-4 bg-VariantBlack text-VariantGray text-xs px-3 py-1 rounded-full border border-[#202026]">
					Popular
				</div>
			)}

			<div className="mb-4 lg:mb-8 min-h-[150px] lg:min-h-[180px]">
				<FadeInUp delay={0.3}>
					<h3 className="text-[#F5F5F5] text-lg mb-6">{plan.title}</h3>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					<div className="flex items-baseline gap-2 mb-2">
						<span className={`text-[28px] lg:text-[32px] ${isEnterprise ? "text-[#AA08FB]" : "text-white"}`}>
							{plan.price}
						</span>
						{plan.duration && <span className="text-[#F5F5F5] text-xl">{plan.duration}</span>}
					</div>
					<p
						className="text-[#D5D5D5] md:w-[80%] xl:w-full text-[12px] lg:text-[14px] mt-2"
						dangerouslySetInnerHTML={{ __html: plan.description ?? "" }}
					/>
				</FadeInUp>
			</div>

			<div className="">
				<FadeInUp delay={0.7}>
					<div className="mb-7 lg:mb-12">
						{plan.href ? (
							<Button variant="premium" size="premium" className="text-base font-normal px-8 lg:px-10" asChild>
								<Link href={plan.href}>
									{plan.cta} <MoveUpRight size={18} />
								</Link>
							</Button>
						) : (
							<Button variant="premium" size="premium" className="text-base font-normal px-8 lg:px-10">
								{plan.cta} <MoveUpRight size={18} />
							</Button>
						)}
					</div>
				</FadeInUp>

				<div className="relative flex items-center justify-center mb-8">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-[#202026]"></div>
					</div>
					<span className="relative px-4 bg-[#0C0B14] text-[14px] text-[#D5D5D5]">
						{plan.includedLabel ??
							(plan.id === "free"
								? "Included"
								: plan.id === "basic"
									? "Everything in Free +"
									: "Everything in Basic +")}
					</span>
				</div>

				<ul className="space-y-2 lg:space-y-4 pb-4">
					{plan.features.map((feature, i) => (
						<FadeInUp key={i} delay={0.9}>
							<li className="flex gap-2 lg:gap-3 items-start text-[#D5D5D5]">
								<CheckIcon size={18} className="mt-1 flex-shrink-0 text-white" />
								<span className="text-[14px] lg:text-[15px] ">{feature}</span>
							</li>
						</FadeInUp>
					))}
				</ul>
			</div>
		</div>
	);
};
