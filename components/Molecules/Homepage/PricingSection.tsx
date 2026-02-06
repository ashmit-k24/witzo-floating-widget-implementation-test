import { CheckIcon } from "lucide-react";
import { FeaturedPricingCard } from "./FeaturedPricingCard";
import { PRICING_PLANS } from "./Pricing_plan";
import { PricingCard } from "./PricingCard";
import { Button } from "@/components/ui/button";
import ShinyText from "@/components/ShinyText";

const PricingSection = () => {
	return (
		<section className="PricingSection sec-padding">
			<div className="container">
				<h2 className="section-title-h2 text-center">
					<ShinyText
						text="The best work solution, for the best price."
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

				<div className="buttons  mt-10 md:mt-20 flex md:flex-row flex-col justify-between items-center md:items-end">
					<div className="label bg-[#F8F9FA] rounded-[4px] shadow-sm py-2 px-6 w-fit h-fit">
						<span className="flex items-center gap-2.5">
							<CheckIcon size={14} strokeWidth={4} color="#18794E" />
							100% Money-back Guarantee
						</span>
					</div>

					<div className="right-col">
						<p className="text-[#4A2FFF] font-medium text-[12px] text-center md:text-right mt-2 md:mt-0">
							Save up to 30% with yearly
						</p>
						<div className="duration-buttons bg-[#F8F9FA] p-1.5 shadow-sm flex w-fit gap-2 mt-2 rounded-[4px]">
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
