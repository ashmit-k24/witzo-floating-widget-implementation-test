"use client";
import React, { useEffect, useMemo, useState } from "react";
import { fetchBillingPlans } from "@/providers/subscription";
import { BillingPlan } from "@/types/subscription";
import { MARKETING_PRICING_PLANS } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { Check, CheckCircle2 } from "lucide-react";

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

		return MARKETING_PRICING_PLANS.map((marketingPlan) => {
			const livePlan = plansByName.get(marketingPlan.id);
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
				price: isFree
					? "Free"
					: isEnterprise
						? "Custom"
						: displayAmount !== null
							? formatPrice(displayAmount)
							: "Pricing unavailable",
				originalPrice: showDiscount ? formatPrice(originalMonthlyAmount!) : undefined,
				discountBadge: showDiscount ? `Save ${discountPercent}% off` : undefined,
				duration: !isFree && !isEnterprise && displayAmount !== null ? `/mo` : "",
				description:
					isYearly && !isFree && !isEnterprise
						? `Billed annually. ${marketingPlan.homeSummary}`
						: marketingPlan.homeSummary,
				cta: "Select plan",
				isPopular: marketingPlan.isPopular,
				features: marketingPlan.homeHighlights,
				includedLabel: marketingPlan.includedLabel,
				href: marketingPlan.homeCtaHref,
			};
		});
	}, [isYearly, plans]);

	return (
		<section className="PricingSection sec-padding bg-white">
			<div className="container">
				<div className="top-section max-w-[627px] mx-auto text-center mb-10">
					<h2 className="section-title-h2 text-black">
						The Best Work Solution,
						<br />
						For the <span className="text-gradient">Best Price</span>
					</h2>
					<p className="text-[#767676] mt-4 w-10/12 mx-auto">Transparent pricing for businesses of every size.</p>
				</div>

				<div className="flex flex-col items-center justify-center relative z-10">
					<div className="inline-flex items-center p-1 bg-[#F4F4F5] rounded-full">
						<button
							onClick={() => setIsYearly(false)}
							className={`px-6 py-2 rounded-full text-[14px] font-medium transition-all ${
								!isYearly ? "bg-white text-black shadow-sm" : "text-[#71717A] hover:text-black hover:bg-white/50"
							}`}
						>
							Monthly
						</button>
						<button
							onClick={() => setIsYearly(true)}
							className={`px-6 py-2 flex items-center gap-1.5 rounded-full text-[14px] font-medium transition-all ${
								isYearly
									? "bg-[#D92D92] text-white shadow-sm shadow-[#D92D92]/30"
									: "text-[#71717A] hover:text-black hover:bg-white/50"
							}`}
						>
							<span className="text-sm font-bold leading-none mt-[-1px] text-white/90">✦</span> Annually
						</button>
					</div>

					<div className="flex items-center gap-2 mt-5 font-medium text-[13px] text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full">
						<CheckCircle2 size={14} className="text-[#10B981]" />
						<span>Pay yearly. Save 20%</span>
					</div>
				</div>

				<div className="max-w-[1200px] mx-auto mt-16 pb-12">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative">
						{pricingPlans.map((plan, idx) => (
							<div
								key={plan.id}
								className={`flex flex-col pt-8 pb-10 px-8 bg-white border-b lg:border-b-0 
                                ${plan.isPopular ? "lg:-mx-[2px] lg:border-x-[1.5px] lg:border-[#D63A8D] z-10 " : "lg:border-r border-[#E5E7EB]"} 
                                ${idx === 3 ? "lg:border-r-0" : ""}`}
							>
								<div className="flex items-center justify-between mb-2">
									<h3 className="text-[22px] font-medium text-black">{plan.title}</h3>
									{plan.isPopular && (
										<span className="text-[10px] font-bold uppercase tracking-wider text-[#D92D92] bg-[#FDF2F8] px-2.5 py-1 rounded-full">
											Popular
										</span>
									)}
								</div>

								<div className="mt-8 flex flex-col h-[60px] justify-end">
									{plan.originalPrice && (
										<div className="flex items-center gap-2 mb-1">
											<span className="text-[16px] text-gray-400 line-through decoration-gray-300">
												{plan.originalPrice}
											</span>
											<span className="text-[13px] font-semibold text-[#10B981]">{plan.discountBadge}</span>
										</div>
									)}
									<div className="flex items-baseline gap-1">
										<span
											className={`font-semibold text-black leading-none ${plan.price === "Free" || plan.price === "Custom" ? "text-[28px]" : "text-[32px]"}`}
										>
											{plan.price}
										</span>
										{plan.duration && <span className="text-[16px] text-[#A1A1AA] font-normal">{plan.duration}</span>}
									</div>
								</div>

								<p className="text-[13px] text-[#A1A1AA] leading-[1.6] mt-5 min-h-[60px]">{plan.description}</p>

								<button
									className={`w-full py-3 mt-6 rounded-full font-medium text-[15px] transition-all ${
										plan.isPopular
											? "bg-[linear-gradient(242.44deg,rgba(217,45,146,0.9)_7.02%,rgba(247,73,69,0.9)_87.34%)] text-white shadow-md hover:opacity-90"
											: "border border-[#D92D92] text-[#D92D92] bg-white hover:bg-pink-50"
									}`}
								>
									{plan.cta}
								</button>

								<div className="mt-10">
									<h4 className="text-[14px] font-bold text-black mb-6">{plan.includedLabel || "Highlights"}</h4>
									<ul className="flex flex-col gap-4">
										{plan.features.map((feat, i) => (
											<li key={i} className="flex items-start gap-3">
												<Check size={16} className="text-white bg-[#00CF66] rounded-full p-0.5 shrink-0 mt-[2px]" />
												<span className="text-[13px] text-[#71717A] leading-[1.4]">{feat}</span>
											</li>
										))}
									</ul>
								</div>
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
