"use client";
import React, { useEffect, useMemo, useState } from "react";
import { fetchBillingPlans } from "@/providers/subscription";
import { BillingPlan } from "@/types/subscription";
import { formatPricingFeatureLabel, MARKETING_PRICING_PLANS } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

const FALLBACK_PLAN_PRICES: Record<"free" | "basic" | "standard", { monthly: number; yearly: number }> = {
	free: { monthly: 0, yearly: 0 },
	basic: { monthly: 30, yearly: 288 },
	standard: { monthly: 60, yearly: 576 },
};

const PLAN_DISPLAY_ORDER: Record<string, number> = {
	free: 1,
	basic: 2,
	standard: 3,
	enterprise: 4,
};

const formatPrice = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

function PlanHighlights({ highlights, title }: { highlights: string[]; title: string }) {
	const [isExpanded, setIsExpanded] = useState(false);
	const [isMobile, setIsMobile] = useState(false);
	const LIMIT = 6;

	useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth < 1280);
		checkMobile();
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	const shouldTruncate = isMobile && highlights.length > LIMIT;
	const visibleHighlights =
		isMobile || (window.innerWidth >= 1280 && highlights.length > 5) ? highlights.slice(0, 5) : highlights;

	return (
		<div className="mt-10 xl:mt-12">
			<h4 className="text-[14px] font-bold text-black mb-6 xl:mb-8">{title}</h4>
			<ul className="flex flex-col gap-4">
				{visibleHighlights.map((feat, i) => (
					<li key={i} className="flex items-start gap-3">
						<Check strokeWidth={1.5} size={18} className="text-[#039c50] shrink-0 mt-[2px]" />
						<span
							className="text-[14px] text-black/90 leading-normal"
							dangerouslySetInnerHTML={{ __html: formatPricingFeatureLabel(feat) }}
						/>
					</li>
				))}
			</ul>
			{shouldTruncate && (
				<button
					onClick={() => setIsExpanded(!isExpanded)}
					className="mt-6 text-[14px] hidden lg:flex font-semibold text-[#D92D92]  items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer group"
				>
					{isExpanded ? (
						<>
							Show less <ChevronUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
						</>
					) : (
						<>
							Show more ({highlights.length - LIMIT} more)
							<ChevronDown size={16} className="transition-transform group-hover:translate-y-0.5" />
						</>
					)}
				</button>
			)}
		</div>
	);
}

const PricingSection = () => {
	const [isYearly, setIsYearly] = useState(false);
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [isLoadingPlans, setIsLoadingPlans] = useState(true);
	const [plansError, setPlansError] = useState<string | null>(null);

	useEffect(() => {
		let mounted = true;

		const loadPlans = async () => {
			try {
				const fetched = await fetchBillingPlans();
				if (!mounted) {
					return;
				}
				setPlansError(null);
				setPlans(fetched.filter((plan) => plan.isActive));
			} catch (error) {
				console.error("Failed to load pricing plans", error);
				if (mounted) {
					setPlansError("Unable to load latest pricing right now.");
				}
			} finally {
				if (mounted) {
					setIsLoadingPlans(false);
				}
			}
		};

		void loadPlans();

		return () => {
			mounted = false;
		};
	}, []);

	const pricingPlans = useMemo(() => {
		const plansByName = new Map(
			[...plans]
				.sort((a, b) => (PLAN_DISPLAY_ORDER[a.name] ?? 99) - (PLAN_DISPLAY_ORDER[b.name] ?? 99))
				.map((plan) => [plan.name, plan] as const),
		);

		return MARKETING_PRICING_PLANS.map((marketingPlan, idx) => {
			const livePlan = plansByName.get(marketingPlan.id);
			const billingDetails = isYearly ? marketingPlan.annually : marketingPlan.monthly;

			const fallbackAmount =
				marketingPlan.id === "enterprise"
					? null
					: FALLBACK_PLAN_PRICES[marketingPlan.id as keyof typeof FALLBACK_PLAN_PRICES][
							isYearly ? "yearly" : "monthly"
						];
			const resolvedAmount = livePlan ? (isYearly ? livePlan.yearlyPrice : livePlan.monthlyPrice) : fallbackAmount;
			const amount = getHardcodedPlanPrice(
				livePlan?.name ?? marketingPlan.id,
				isYearly ? "yearly" : "monthly",
				resolvedAmount,
			);
			const isFree = marketingPlan.id === "free";
			const isEnterprise = marketingPlan.id === "enterprise";

			const displayAmount = amount !== null && isYearly && !isFree && !isEnterprise ? amount / 12 : amount;

			const baseMonthly = livePlan
				? livePlan.monthlyPrice
				: !isEnterprise
					? FALLBACK_PLAN_PRICES[marketingPlan.id as keyof typeof FALLBACK_PLAN_PRICES]["monthly"]
					: null;

			const originalMonthlyAmount =
				baseMonthly !== null ? getHardcodedPlanPrice(livePlan?.name ?? marketingPlan.id, "monthly", baseMonthly) : null;

			const showDiscount =
				isYearly &&
				!isFree &&
				!isEnterprise &&
				originalMonthlyAmount !== null &&
				displayAmount !== null &&
				originalMonthlyAmount > displayAmount;
			const discountPercent = showDiscount
				? Math.round(((originalMonthlyAmount! - displayAmount!) / originalMonthlyAmount!) * 100)
				: 0;

			return {
				id: marketingPlan.id,
				title: marketingPlan.title,
				subTitle: marketingPlan.subTitle,
				price: isFree
					? "$0"
					: isEnterprise
						? "Custom"
						: displayAmount !== null
							? formatPrice(displayAmount)
							: "Pricing unavailable",
				originalPrice: billingDetails.originalPrice || (showDiscount ? formatPrice(originalMonthlyAmount!) : undefined),
				discountBadge: billingDetails.discount || (showDiscount ? `Save ${discountPercent}% off` : undefined),
				duration: !isFree && !isEnterprise && displayAmount !== null ? `/mo` : "",
				description: billingDetails.homeSummary,
				cta: idx === 0 ? "Star For Free" : idx === 3 ? "Contact Sales" : "Start Trial",
				isPopular: marketingPlan.isPopular,
				features: marketingPlan.detailHighlights,
				includedLabel: marketingPlan.includedLabel,
				href: marketingPlan.homeCtaHref,
			};
		});
	}, [isYearly, plans]);

	return (
		<section className="PricingSection sec-padding bg-white">
			<div className="container">
				<div className="top-section max-w-[627px] mx-auto text-center mb-10">
					<h2 className="section-title-h2 text-black mb-7.5">
						Powerful AI.
						<br />
						<span className="text-gradient">Simple pricing.</span>
					</h2>
					<p className="text-black/60 mt-4 w-10/12 mx-auto">
						Simple, transparent pricing that scales with your business.
					</p>
				</div>

				<div className="flex flex-col items-center justify-center relative z-10">
					<div className="inline-flex items-center p-1 bg-[#F4F4F5] rounded-full">
						<button
							onClick={() => setIsYearly(false)}
							className={`px-5 py-2 rounded-full text-[15px] font-semibold transition-all ${
								!isYearly ? "bg-white text-black shadow-sm" : "text-[#71717A] hover:text-black hover:bg-white/50"
							}`}
						>
							Monthly
						</button>
						<button
							onClick={() => setIsYearly(true)}
							className={`px-4 py-2 flex items-center gap-1.5 rounded-full text-[15px] font-semibold transition-all ${
								isYearly
									? "bg-[#D92D92] text-white shadow-sm shadow-[#D92D92]/30"
									: "text-black hover:text-black hover:bg-white/50"
							}`}
						>
							<span
								className={`text-sm font-bold leading-none -mt-px ${isYearly ? "text-white/90" : "text-[#D92D92]"}`}
							>
								✦
							</span>
							Annually
						</button>
					</div>

					<div className="flex items-center gap-2 mt-2.5 font-medium text-[13px] text-[#10B981]  rounded-full">
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
							<path
								d="M7.42696 1.3419C7.59371 1.15567 7.79785 1.0067 8.02607 0.904706C8.25429 0.802716 8.50146 0.75 8.75143 0.75C9.0014 0.75 9.24857 0.802716 9.47679 0.904706C9.70501 1.0067 9.90915 1.15567 10.0759 1.3419L10.6981 2.03702C10.876 2.23569 11.0962 2.39181 11.3426 2.49383C11.5889 2.59584 11.855 2.64114 12.1213 2.62637L13.0546 2.57481C13.3043 2.56105 13.554 2.6001 13.7875 2.68941C14.0211 2.77872 14.2331 2.91629 14.4099 3.09312C14.5866 3.26996 14.7241 3.48209 14.8133 3.71566C14.9025 3.94923 14.9414 4.19899 14.9276 4.44863L14.876 5.38109C14.8614 5.64717 14.9067 5.91313 15.0087 6.15932C15.1107 6.4055 15.2668 6.6256 15.4653 6.80334L16.1605 7.42557C16.3468 7.59233 16.4959 7.79653 16.598 8.02483C16.7001 8.25313 16.7529 8.5004 16.7529 8.75049C16.7529 9.00058 16.7001 9.24785 16.598 9.47615C16.4959 9.70445 16.3468 9.90865 16.1605 10.0754L15.4653 10.6976C15.2667 10.8755 15.1106 11.0957 15.0085 11.3421C14.9065 11.5884 14.8612 11.8546 14.876 12.1208L14.9276 13.0541C14.9413 13.3038 14.9023 13.5535 14.813 13.787C14.7236 14.0206 14.5861 14.2326 14.4092 14.4094C14.2324 14.5861 14.0203 14.7236 13.7867 14.8128C13.5531 14.902 13.3034 14.9409 13.0537 14.9271L12.1213 14.8755C11.8552 14.8609 11.5892 14.9062 11.343 15.0082C11.0969 15.1102 10.8768 15.2663 10.699 15.4648L10.0768 16.16C9.91004 16.3463 9.70584 16.4954 9.47753 16.5975C9.24923 16.6996 9.00196 16.7524 8.75187 16.7524C8.50179 16.7524 8.25452 16.6996 8.02621 16.5975C7.79791 16.4954 7.59371 16.3463 7.42696 16.16L6.80472 15.4648C6.62689 15.2662 6.40664 15.1101 6.1603 15.008C5.91395 14.906 5.64781 14.8607 5.38158 14.8755L4.44823 14.9271C4.19859 14.9408 3.94885 14.9018 3.71532 14.8125C3.48179 14.7231 3.26973 14.5856 3.09298 14.4087C2.91622 14.2319 2.77876 14.0198 2.68956 13.7862C2.60036 13.5526 2.56143 13.3029 2.57531 13.0532L2.62686 12.1208C2.6415 11.8547 2.59614 11.5887 2.49413 11.3426C2.39211 11.0964 2.23606 10.8763 2.03752 10.6985L1.34239 10.0763C1.15602 9.90954 1.00692 9.70534 0.904842 9.47704C0.802763 9.24873 0.75 9.00146 0.75 8.75138C0.75 8.50129 0.802763 8.25402 0.904842 8.02572C1.00692 7.79742 1.15602 7.59322 1.34239 7.42646L2.03752 6.80423C2.23619 6.62639 2.39231 6.40615 2.49432 6.1598C2.59634 5.91345 2.64164 5.64731 2.62686 5.38109L2.57531 4.44774C2.56168 4.19816 2.60082 3.94852 2.69019 3.7151C2.77956 3.48168 2.91715 3.26973 3.09397 3.09307C3.27079 2.91642 3.48287 2.77904 3.71638 2.68989C3.94988 2.60074 4.19956 2.56183 4.44912 2.5757L5.38158 2.62726C5.64766 2.64189 5.91363 2.59653 6.15981 2.49452C6.40599 2.39251 6.6261 2.23646 6.80384 2.03791L7.42696 1.3419Z"
								stroke="#00CF66"
								stroke-width="1.5"
							/>
							<path
								d="M6.52832 6.52881H6.53721V6.5377H6.52832V6.52881ZM10.9729 10.9733H10.9817V10.9822H10.9729V10.9733Z"
								stroke="#00CF66"
								stroke-width="1.5"
								stroke-linejoin="round"
							/>
							<path
								d="M11.4174 6.08447L6.08398 11.4179"
								stroke="#00CF66"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						<span>Pay yearly. Save 20%</span>
					</div>
				</div>

				<div className="max-w-[1200px] mx-auto mt-16 pb-12">
					<div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar md:grid-cols-2 lg:grid-cols-4 relative px-0 md:px-0 scroll-p-4 mt-15 md:mt-20">
						{pricingPlans.map((plan, idx) => (
							<div
								key={plan.id}
								className={`flex flex-col shrink-0 w-[75vw] sm:w-[320px] md:w-auto snap-center pt-5 xl:pt-10 pb-5 xl:pb-12 px-4 xl:px-6 bg-white border rounded-2xl mx-2 md:mx-0 md:rounded-none md:border-0 md:border-b lg:border-b-0
								${plan.isPopular ? "border-[#D92D92] border-2 md:border-x-[1.5px] md:border-[#D63A8D] z-10" : "border-[#E5E7EB] md:border-r"}
								${idx === 3 ? "lg:border-r-0" : ""}`}
							>
								<div className="flex items-center justify-between mb-1">
									<h3 className="text-[28px] font-medium text-black mb-1">{plan.title}</h3>
									{plan.isPopular && (
										<span className="text-[12px] font-bold uppercase tracking-wider bg-[#FDF2F8] px-3 py-1 rounded-full">
											<span className="bg-clip-text font-extrabold text-transparent bg-[linear-gradient(90deg,#AD23B2_0%,#DE3B6C_100%)]">
												Popular
											</span>
										</span>
									)}
								</div>
								<p className="text-[14px] text-black/60 font-normal mb-2">{plan.subTitle}</p>

								<div className="md:mt-8 flex flex-col h-[70px] justify-end">
									{plan.originalPrice && (
										<div className="flex items-center gap-2 mb-1">
											<span className="text-[16px] text-gray-400 line-through decoration-gray-300">
												{plan.originalPrice}
											</span>
											<span className="text-[14px] font-semibold text-[#10B981]">{plan.discountBadge}</span>
										</div>
									)}
									<div className="flex items-baseline gap-1">
										<span
											className={`font-bold leading-none ${
												plan.price === "$0" || plan.price === "Custom" ? "text-[28px]" : "text-[32px]"
											} ${
												plan.price === "Custom"
													? "bg-clip-text text-transparent bg-[linear-gradient(90deg,#AE23B0_0%,#DC3A6F_100%)]"
													: "text-black"
											}`}
										>
											{plan.price}
										</span>
										{plan.duration && <span className="text-[16px] text-black/80 font-normal">{plan.duration}</span>}
									</div>
								</div>

								<p className="text-[14px] text-black/60 leading-[1.6] mt-6 min-h-[30px]">{plan.description}</p>

								<button
									className={`w-full starSweepHover cursor-pointer py-3.5 mt-6 md:mt-8 rounded-full font-semibold text-[15px] transition-all ${
										plan.isPopular
											? "bg-[linear-gradient(102.39deg,#7A08FA_-79.19%,#F4464B_130.72%)] text-white shadow-lg shadow-purple-200 hover:opacity-90"
											: "border-[1.5px] border-[#D92D92] text-[#D92D92] bg-white hover:text-white hover:bg-[linear-gradient(102.39deg,#7A08FA_-79.19%,#F4464B_130.72%)]"
									}`}
								>
									{plan.cta}
								</button>

								<PlanHighlights
									highlights={plan.features}
									title={plan.includedLabel || (idx === 0 ? "Features" : "Everything in previous +")}
								/>
							</div>
						))}
					</div>

					{isLoadingPlans && <p className="text-center mt-10 text-sm text-[#A1A1AA]">Loading latest pricing...</p>}
					{!isLoadingPlans && plansError && <p className="text-center mt-10 text-sm text-red-500">{plansError}</p>}
				</div>
			</div>
		</section>
	);
};

export default PricingSection;
