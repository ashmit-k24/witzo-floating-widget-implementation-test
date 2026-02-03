import { CheckIcon } from "lucide-react";
import { FeaturedPricingCard } from "./FeaturedPricingCard";
import { PRICING_PLANS } from "./Pricing_plan";
import { PricingCard } from "./PricingCard";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
	return (
		<section className="PricingSection sec-padding">
			<div className="container">
				<h2 className="section-title-h2 text-center">The best work solution, for the best price.</h2>

				<div className="buttons mt-20 flex justify-between items-end">
					<div className="label bg-[#F8F9FA] rounded-[4px] shadow-sm py-2 px-6 w-fit h-fit">
						<span className="flex items-center gap-2.5">
							<CheckIcon size={14} strokeWidth={4} color="#18794E" />
							100% Money-back Guarantee
						</span>
					</div>

					<div className="right-col">
						<p className="text-[#4A2FFF] font-medium text-[12px] text-right">Save up to 30% with yearly</p>
						<div className="duration-buttons bg-[#F8F9FA] p-1.5 shadow-sm flex gap-2 mt-2 rounded-[4px]">
							<Button className="bg-transparent text-black hover:text-white shadow-none">MONTHLY</Button>
							<Button>YEARLY</Button>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
					{PRICING_PLANS.map((plan, index) =>
						index === 2 ? <FeaturedPricingCard key={plan.id} plan={plan} /> : <PricingCard key={plan.id} plan={plan} />,
					)}
				</div>
			</div>
		</section>
	);
};

export default PricingSection;
