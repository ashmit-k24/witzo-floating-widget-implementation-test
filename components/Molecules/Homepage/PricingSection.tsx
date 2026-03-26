import FadeInUp from "@/components/Animations/FadeInUp";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { MARKETING_PRICING_PLANS } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { fetchBillingPlans } from "@/providers/subscription";
import { BillingPlan } from "@/types/subscription";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PricingCard } from "./PricingCard";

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
					? "Free"
					: isEnterprise
						? "Custom"
						: displayAmount !== null
							? formatPrice(displayAmount)
							: "Pricing unavailable",
				originalPrice: billingDetails.originalPrice || (showDiscount ? formatPrice(originalMonthlyAmount!) : undefined),
				discountBadge: billingDetails.discount || (showDiscount ? `Save ${discountPercent}%` : undefined),
				duration: !isFree && !isEnterprise && displayAmount !== null ? `/month` : "",
				description: billingDetails.homeSummary,
				cta: isEnterprise ? "Contact Sales" : "Get Started",
				isPopular: marketingPlan.isPopular,
				features: marketingPlan.homeHighlights,
				includedLabel: marketingPlan.includedLabel,
				href: marketingPlan.homeCtaHref,
			};
		});
	}, [isYearly, plans]);

	return (
		<div className="bg-VariantBlack">
			<section className="PricingSection  border-t border-[#202026]">
				<div className="container">
					{/* Header Section */}
					<div className="flex flex-col md:flex-row justify-between items-start border-b border-l border-r border-[#202026] p-6 gap-6">
						<div className="max-w-xl">
							<FadeInUp delay={0.3}>
								<h2 className="section-title-h2 text-white leading-tight">
									The Best Work Solution, For the Best Price
								</h2>
							</FadeInUp>
						</div>
						<div className="max-w-md">
							<FadeInUp delay={0.5}>
								<p className="text-VariantGray">Simple, transparent pricing that scales with your business.</p>
							</FadeInUp>
						</div>
					</div>

					{/* Toggle Section */}
					<FadeInUp delay={0.7}>
						<div className="flex justify-center items-center gap-4 border-l border-r border-[#202026] p-6">
							<span className={`text-lg ${!isYearly ? "text-white" : "text-gray-500"}`}>Monthly</span>
							<div
								className="relative w-14 h-7 bg-gray-800 rounded-full cursor-pointer p-1 transition-colors duration-300"
								onClick={() => setIsYearly(!isYearly)}
							>
								<div
									className={`absolute top-1 left-1 w-5 h-5 rounded-full transition-transform duration-300 ${isYearly ? "translate-x-7" : "translate-x-0"}`}
									style={{
										background:
											"linear-gradient(242.44deg, rgba(107, 12, 222, 0.8) 7.02%, rgba(247, 73, 69, 0.8) 87.34%)",
									}}
								/>
							</div>
							<div className="flex items-center gap-2">
								<span className={`text-lg ${isYearly ? "text-white" : "text-gray-500"}`}>Yearly</span>
								<span
									className={`text-xs px-2 py-1 rounded-full border transition-all duration-300 ${isYearly ? "bg-[#AA08FB] text-white border-[#AA08FB]/50" : "bg-gray-800 text-gray-400 border-gray-700"}`}
								>
									20% OFF
								</span>
							</div>
						</div>
					</FadeInUp>
					{/* Pricing Cards Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
						{pricingPlans.map((plan) => (
							<PricingCard key={plan.id} plan={plan} />
						))}
					</div>
					{isLoadingPlans ? (
						<p className="border-l border-r border-[#202026] px-6 pb-6 text-sm text-VariantGray">
							Loading latest pricing...
						</p>
					) : null}
					{!isLoadingPlans && plansError ? (
						<p className="border-l border-r border-[#202026] px-6 pb-6 text-sm text-red-300">{plansError}</p>
					) : null}
					{!isLoadingPlans && !plansError && pricingPlans.length === 0 ? (
						<p className="border-l border-r border-[#202026] px-6 pb-6 text-sm text-VariantGray">
							No active plans available right now.
						</p>
					) : null}
				</div>
			</section>

			<section className="border-t border-[#202026]">
				<div className="container">
					<div className="p-8 px-6 lg:px-10 border-l border-b border-r border-[#202026] bg-linear-to-r from-transparent via-gray-900/50 to-transparent flex flex-col lg:flex-row justify-between items-center gap-8">
						<div className="flex flex-col lg:flex-row items-center justify-self-auto gap-4 relative">
							<FadeInUp delay={0.3}>
								<h3 className="section-title-h2 text-white !font-normal">
									You Don&apos;t Just Get <br /> a Platform. You Get a Crew.
								</h3>
								<p className="text-VariantGray mt-2 lg:w-[60%]">
									Get guidance, onboarding support, and ongoing improvements as you scale your AI chatbot deployment.
								</p>
							</FadeInUp>

							<FadeInUp delay={0.5}>
								<div className="">
									<Image src={IMAGE_URLS.GROUP_IMAGE} alt="" height={55} width={200} className="h-auto w-auto" />
								</div>
							</FadeInUp>
						</div>
						<FadeInUp delay={0.7}>
							<Button variant="premium" size="premium" className="font-normal text-base" asChild>
								<Link href="/contact-us">
									Chat with our Experts <MoveRight size={18} />
								</Link>
							</Button>
						</FadeInUp>
					</div>
				</div>
			</section>

			<section className="">
				<div className="container">
					<div className="border-x h-[100px] lg:h-[160px] border-[#202026]"></div>
				</div>
			</section>
		</div>
	);
};

export default PricingSection;
