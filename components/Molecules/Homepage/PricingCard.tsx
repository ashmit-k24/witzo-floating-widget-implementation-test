import FadeInUp from "@/components/Animations/FadeInUp";
import { Button } from "@/components/ui/button";
import { formatPricingFeatureLabel } from "@/data/content/pricing";
import { CheckIcon, MoveUpRight } from "lucide-react";
import Link from "next/link";
import { PricingCardProps } from "./Pricing_plan";

export const PricingCard = ({ plan }: PricingCardProps) => {
	const isEnterprise = plan.id === "enterprise";

	// style={{
	// 				background: "linear-gradient(242.44deg, rgba(107, 12, 222, 0.8) 7.02%, rgba(247, 73, 69, 0.8) 87.34%)",
	// 			}}
	return (
		<div
			className={`relative group p-3 lg:p-5 flex flex-col h-full transition-all duration-300 overflow-hidden ${
				plan.isPopular
					? "border border-[#673EE6] bg-[radial-gradient(100%_60%_at_17%_5%,#2d1b54_0%,#0c0b14_100%)] z-10 rounded-[16px]"
					: "border border-b-0 border-[#202026] bg-transparent rounded-[16px]"
			}`}
		>
			{plan.isPopular && (
				<div className="absolute top-4 right-4 bg-white text-VariantBlack text-xs px-4 font-medium py-1 rounded-full border border-[#202026]">
					Popular
				</div>
			)}

			<div className="mb-4 lg:mb-8 min-h-[150px] lg:min-h-[180px]">
				<FadeInUp delay={0.3}>
					<h3 className="text-[#F5F5F5] text-lg mb-1">{plan.title}</h3>
					<p className="text-white/40 text-[14px] font-normal mb-8 lowercase tracking-wide ">{plan.subTitle}</p>
				</FadeInUp>
				<FadeInUp delay={0.5}>
					{plan.originalPrice && plan.discountBadge && (
						<div className="flex items-center gap-2 mb-1">
							<span className="text-white/40 font-extralight line-through text-sm lg:text-base">
								{plan.originalPrice}
							</span>
							<span className="bg-[#AA08FB]/20 text-white text-[10px] lg:text-xs px-2 py-0.5 rounded-full border border-[#AA08FB]/30 font-medium">
								{plan.discountBadge}
							</span>
						</div>
					)}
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
							<Button
								variant="premium"
								size="premium"
								className={`text-base font-normal px-8 lg:px-10 ${
									plan.isPopular
										? "bg-[#880EE7]! hover:bg-[]! border-[#673EE6]! hover:border-[#5229C8]! shadow-none! before:hidden!"
										: ""
								}`}
								asChild
							>
								<Link href={plan.href}>
									{plan.cta} <MoveUpRight size={18} />
								</Link>
							</Button>
						) : (
							<Button
								variant="premium"
								size="premium"
								className={`text-base font-normal px-8 lg:px-10 ${
									plan.isPopular
										? "bg-[#673EE6]! hover:bg-[#5229C8]! border-[#673EE6]! hover:border-[#5229C8]! shadow-none! before:hidden!"
										: ""
								}`}
							>
								{plan.cta} <MoveUpRight size={18} />
							</Button>
						)}
					</div>
				</FadeInUp>

				<div className="relative flex items-center justify-center mb-8">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-[#202026]"></div>
					</div>
					<span className="relative px-4 text-[14px] text-[#D5D5D5]">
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
								<CheckIcon size={18} className="mt-1 shrink-0 text-white" />
								<span
									className="text-[14px] lg:text-[15px] "
									dangerouslySetInnerHTML={{ __html: formatPricingFeatureLabel(feature) }}
								/>
							</li>
						</FadeInUp>
					))}
				</ul>
			</div>
		</div>
	);
};
