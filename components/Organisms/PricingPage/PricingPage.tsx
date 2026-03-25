"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import FadeInUp from "@/components/Animations/FadeInUp";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { MARKETING_PRICING_PLANS, PRICING_COMPARISON_ROWS, PricingPlanId } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { getBillingCycleTransitionMessage, isBillingCycleLockedToYearly } from "@/lib/subscriptionTransitions";
import { useAuth } from "@/providers/AuthProvider";
import { fetchBillingPlans, fetchCurrentSubscription, startSubscriptionCheckout } from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";
import { Check, CheckCircle2, ChevronDown, ChevronUp, MoveRight, MoveUpRight } from "lucide-react";
import Image from "next/image";
import GetACrewCtaSection from "@/components/Molecules/HomePageNew/GetACrewCtaSection";

const formatCurrency = (amount: number): string => `$${amount.toLocaleString("en-US")}`;
const FALLBACK_PLAN_PRICES: Record<Exclude<PricingPlanId, "enterprise">, { monthly: number; yearly: number }> = {
	free: { monthly: 0, yearly: 0 },
	basic: { monthly: 30, yearly: 288 },
	standard: { monthly: 60, yearly: 576 },
};

const CONTACT_TEAM_MESSAGE = "Please contact the team to activate this plan.";

function hasProviderPlanForCycle(plan: BillingPlan, billingCycle: BillingCycle): boolean {
	const providerPlanId = billingCycle === "monthly" ? plan.paddleMonthlyPriceId : plan.paddleYearlyPriceId;
	return typeof providerPlanId === "string" && providerPlanId.trim().length > 0;
}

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
	const visibleHighlights = shouldTruncate && !isExpanded ? highlights.slice(0, LIMIT) : highlights;

	return (
		<div className="mt-12">
			<h4 className="text-[14px] font-bold text-black mb-8">{title}</h4>
			<ul className="flex flex-col gap-4">
				{visibleHighlights.map((feat, i) => (
					<li key={i} className="flex items-start gap-3">
						<Check size={16} className="text-white bg-[#00CF66] rounded-full p-0.5 shrink-0 mt-[2px]" />
						<span className="text-[14px] text-[#767676] leading-normal">{feat}</span>
					</li>
				))}
			</ul>
			{shouldTruncate && (
				<button
					onClick={() => setIsExpanded(!isExpanded)}
					className="mt-6 text-[14px] font-semibold text-[#D92D92] flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer group"
				>
					{isExpanded ? (
						<>
							Show less <ChevronUp size={16} className="transition-transform group-hover:-translate-y-0.5" />
						</>
					) : (
						<>
							Show more ({highlights.length - LIMIT} more){" "}
							<ChevronDown size={16} className="transition-transform group-hover:translate-y-0.5" />
						</>
					)}
				</button>
			)}
		</div>
	);
}

export default function PricingPage() {
	const { user } = useAuth();
	const router = useRouter();
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscriptionData | null>(null);
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [loading, setLoading] = useState(true);
	const [plansError, setPlansError] = useState<string | null>(null);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [isTableExpanded, setIsTableExpanded] = useState(false);

	useEffect(() => {
		const load = async () => {
			try {
				const fetchedPlans = await fetchBillingPlans();
				setPlansError(null);
				setPlans(fetchedPlans.filter((plan) => plan.isActive));
				if (user) {
					const current = await fetchCurrentSubscription();
					setCurrentSubscription(current);
				}
			} catch (error) {
				setPlansError(error instanceof Error ? error.message : "Failed to load pricing.");
			} finally {
				setLoading(false);
			}
		};
		void load();
	}, [user]);

	const plansByName = useMemo(() => {
		return new Map(plans.map((plan) => [plan.name, plan] as const));
	}, [plans]);

	const currentPlanName = currentSubscription?.currentPlan?.name ?? user?.plan_type ?? "free";
	const isYearlyLocked = isBillingCycleLockedToYearly(currentSubscription);

	useEffect(() => {
		if (isYearlyLocked && billingCycle !== "yearly") {
			setBillingCycle("yearly");
		}
	}, [billingCycle, isYearlyLocked]);

	const displayPlans = useMemo(() => {
		return MARKETING_PRICING_PLANS.map((marketingPlan) => {
			const livePlan = plansByName.get(marketingPlan.id);
			const isFree = marketingPlan.id === "free";
			const isEnterprise = marketingPlan.id === "enterprise";

			const fallbackPrice =
				marketingPlan.id === "enterprise"
					? null
					: FALLBACK_PLAN_PRICES[marketingPlan.id as keyof typeof FALLBACK_PLAN_PRICES][billingCycle];
			const resolvedPrice = livePlan
				? billingCycle === "monthly"
					? livePlan.monthlyPrice
					: livePlan.yearlyPrice
				: fallbackPrice;
			const amount = getHardcodedPlanPrice(livePlan?.name ?? marketingPlan.id, billingCycle, resolvedPrice);

			const displayAmount =
				amount !== null && billingCycle === "yearly" && !isFree && !isEnterprise ? amount / 12 : amount;

			const baseMonthly = livePlan
				? livePlan.monthlyPrice
				: !isEnterprise
					? FALLBACK_PLAN_PRICES[marketingPlan.id as keyof typeof FALLBACK_PLAN_PRICES]["monthly"]
					: null;

			const originalMonthlyAmount =
				baseMonthly !== null ? getHardcodedPlanPrice(livePlan?.name ?? marketingPlan.id, "monthly", baseMonthly) : null;

			const showDiscount =
				billingCycle === "yearly" &&
				!isFree &&
				!isEnterprise &&
				originalMonthlyAmount !== null &&
				displayAmount !== null &&
				originalMonthlyAmount > displayAmount;
			const discountPercent = showDiscount
				? Math.round(((originalMonthlyAmount! - displayAmount!) / originalMonthlyAmount!) * 100)
				: 0;

			return {
				...marketingPlan,
				detailSummary:
					billingCycle === "yearly" && !isFree && !isEnterprise
						? `Billed annually. ${marketingPlan.detailSummary}`
						: marketingPlan.detailSummary,
				livePlan,
				isCurrent: currentPlanName === marketingPlan.id,
				isEnterprise,
				priceLabel: isFree
					? "$0"
					: isEnterprise
						? "Custom"
						: displayAmount !== null
							? formatCurrency(displayAmount)
							: "Pricing unavailable",
				originalPrice: showDiscount ? formatCurrency(originalMonthlyAmount!) : undefined,
				discountBadge: showDiscount ? `Save ${discountPercent}% off` : undefined,
				durationLabel: !isFree && !isEnterprise && displayAmount !== null ? `/mo` : "",
				actionLabel: isEnterprise ? "Contact Sales" : isFree ? "Start Free" : "Select plan",
				checkoutAvailable: livePlan ? hasProviderPlanForCycle(livePlan, billingCycle) : false,
			};
		});
	}, [billingCycle, currentPlanName, plansByName]);

	const onSelectPlan = async (plan: BillingPlan) => {
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}
		if (!user) {
			router.push("/signup");
			return;
		}

		try {
			await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				planName: plan.name,
				onLoading: () => setActionPlanId(plan.id),
				onCancel: () => setActionPlanId(null),
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to complete checkout.");
		} finally {
			setActionPlanId(null);
		}
	};

	const handlePlanAction = async (planId: PricingPlanId) => {
		if (planId === "enterprise") {
			router.push("/contact-us");
			return;
		}

		if (!user) {
			router.push("/signup");
			return;
		}

		router.push("/dashboard/invoices");
	};

	return (
		<div className="bg-white text-black min-h-screen">
			{/* Header Section */}
			<section className="PricingSection sec-padding !pb-0 pt-[120px] lg:pt-[100px]">
				<div className="container">
					<div className="top-section max-w-[750px] mx-auto text-center mb-10">
						<FadeInUp delay={0.2}>
							<h1 className="section-title-h2 text-black mb-6">
								The Best Work Solution,
								<br />
								For the <span className="text-gradient">Best Price</span>
							</h1>
						</FadeInUp>
						<FadeInUp delay={0.3}>
							<p className="text-[#767676] text-lg w-10/12 mx-auto">
								Transparent pricing for businesses of every size. Choose the plan that matches your needs.
							</p>
						</FadeInUp>
					</div>

					{/* Toggle Section */}
					<div className="flex justify-center items-center gap-4 border-l border-r border-[#202026] p-6">
						<span className={`text-lg ${billingCycle === "monthly" ? "text-white" : "text-gray-500"}`}>Monthly</span>
						<div
							className={`relative w-14 h-7 rounded-full p-1 transition-colors duration-300 ${
								isYearlyLocked ? "bg-gray-900/70 cursor-not-allowed opacity-60" : "bg-gray-800 cursor-pointer"
							}`}
							onClick={() => {
								if (!isYearlyLocked) {
									setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly");
								}
							}}
						>
							<div
								className={`absolute top-1 left-1 w-5 h-5 rounded-full transition-transform duration-300 ${billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"}`}
								style={{
									background:
										"linear-gradient(242.44deg, rgba(107, 12, 222, 0.8) 7.02%, rgba(247, 73, 69, 0.8) 87.34%)",
								}}
							/>
						</div>
						<div className="flex items-center gap-2">
							<span className={`text-lg ${billingCycle === "yearly" ? "text-white" : "text-gray-500"}`}>Yearly</span>
							<button
								className={`text-xs px-2 py-1 rounded-full border transition-all duration-300 ${billingCycle === "yearly" ? "bg-[#AA08FB] text-white border-[#AA08FB]/50" : "bg-gray-800 text-gray-400 border-gray-700"}`}
							>
								Monthly
							</button>
							<button
								onClick={() => setBillingCycle("yearly")}
								className={`px-8 py-2.5 flex items-center cursor-pointer gap-1.5 rounded-full text-[15px] font-medium transition-all ${
									billingCycle === "yearly"
										? "bg-[#D92D92] text-white shadow-sm shadow-[#D92D92]/30"
										: "text-[#71717A] hover:text-black hover:bg-white/50"
								}`}
							>
								{billingCycle === "yearly" && (
									<span className="text-sm font-bold leading-none -mt-px text-white/90">✦</span>
								)}{" "}
								Annually
							</button>
						</div>

						<div className="flex items-center gap-2 mt-5 font-medium text-[13px] text-[#10B981] bg-[#10B981]/10 px-4 py-1.5 rounded-full">
							<CheckCircle2 size={14} className="text-[#10B981]" />
							<span>Pay yearly. Save up to 20%</span>
						</div>
					</div>

					{/* Pricing Grid */}
					<div className="pb-20">
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative">
							{displayPlans.map((plan, idx) => {
								const isBusy = plan.livePlan ? actionPlanId === plan.livePlan.id : false;
								const isDisabled = plan.isCurrent || isBusy || loading;

								return (
									<div
										key={plan.id}
										className={`flex flex-col pt-5 xl:pt-10 pb-5 xl:pb-12 px-4 xl:px-6 bg-white border-b lg:border-b-0 
                                        ${plan.isPopular ? "lg:-mx-[2px] lg:border-x-[1.5px] lg:border-[#D63A8D] z-10" : "lg:border-r border-[#E5E7EB]"} 
                                        ${idx === 3 ? "lg:border-r-0" : ""}`}
									>
										<div className="flex items-center justify-between mb-2">
											<h3 className="text-[28px] font-medium text-black">{plan.title}</h3>
											{plan.isPopular && (
												<span className="text-[12px] font-bold uppercase tracking-wider bg-[#FDF2F8] px-3 py-1 rounded-full">
													<span className="bg-clip-text font-extrabold text-transparent bg-[linear-gradient(90deg,#AD23B2_0%,#DE3B6C_100%)]">
														Popular
													</span>
												</span>
											)}
										</div>

										<div className="md:mt-8 flex flex-col h-[70px] justify-end">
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
													className={`font-bold leading-none ${
														plan.priceLabel === "$0" || plan.priceLabel === "Custom" ? "text-[28px]" : "text-[32px]"
													} ${
														plan.priceLabel === "Custom"
															? "bg-clip-text text-transparent bg-[linear-gradient(90deg,#AE23B0_0%,#DC3A6F_100%)]"
															: "text-black"
													}`}
												>
													{plan.priceLabel}
												</span>
												{plan.durationLabel && (
													<span className="text-[16px] text-[#A1A1AA] font-normal">{plan.durationLabel}</span>
												)}
											</div>
										</div>

										<p className="text-[14px] text-[#767676] leading-[1.6] mt-6 min-h-[65px]">{plan.detailSummary}</p>

										<button
											onClick={() => void handlePlanAction(plan.id)}
											disabled={isDisabled}
											className={`w-full py-3.5 md:mt-8 rounded-full cursor-pointer font-semibold text-[15px] transition-all flex items-center justify-center gap-2 ${
												isDisabled
													? "bg-gray-100 text-gray-400 cursor-not-allowed"
													: plan.isPopular
														? "bg-[linear-gradient(102.39deg,#7A08FA_-79.19%,#F4464B_130.72%)] text-white shadow-lg shadow-purple-200 hover:opacity-90"
														: "border-[1.5px] border-[#D92D92] text-[#D92D92] hover:text-white bg-white hover:bg-[linear-gradient(102.39deg,#7A08FA_-79.19%,#F4464B_130.72%)]"
											}`}
										>
											{plan.isCurrent ? "Current Plan" : isBusy ? "Processing..." : plan.actionLabel}
										</button>

										<PlanHighlights
											highlights={plan.detailHighlights}
											title={plan.includedLabel || (idx === 0 ? "Highlights" : "Everything in previous +")}
										/>
									</div>
								);
							})}
						</div>

						{loading && <p className="text-center mt-12 text-sm text-[#A1A1AA]">Loading latest pricing...</p>}
						{!loading && plansError && <p className="text-center mt-12 text-sm text-red-500">{plansError}</p>}
					</div>
				</div>
			</section>

			{/* Crew Section */}
			{/* <section className="bg-[#F9FAFB] border-y border-[#E5E7EB]">
				<div className="container">
					<div className="py-16 px-6 lg:px-12 flex flex-col lg:flex-row justify-between items-center gap-10">
						<div className="flex flex-col lg:flex-row items-center gap-8 text-center lg:text-left">
							<FadeInUp delay={0.2}>
								<h3 className="text-[32px] md:text-[40px] font-semibold text-black leading-tight">
									You Don&apos;t Just Get <br /> a Platform. You Get a Crew.
								</h3>
								<p className="text-[#767676] mt-4 text-lg max-w-[500px]">
									Get guidance, onboarding support, and ongoing improvements as you scale your AI chatbot deployment.
								</p>
							</FadeInUp>

							<FadeInUp delay={0.4}>
								<div className="relative h-[60px] w-[220px]">
									<Image
										src={IMAGE_URLS.GROUP_IMAGE}
										alt="Witzo Crew"
										fill
										className="object-contain"
										sizes="(max-width: 768px) 100vw, 200px"
									/>
								</div>
							</FadeInUp>
						</div>
						<FadeInUp delay={0.6}>
							<Button
								variant="default"
								size="lg"
								className="text-white rounded-full px-8 h-[56px] text-lg font-medium transition-all shadow-lg shadow-pink-100"
								onClick={() => router.push("/contact-us")}
							>
								Chat with our Experts <MoveRight size={20} className="ml-2" />
							</Button>
						</FadeInUp>
					</div>
				</div>
			</section> */}

			<GetACrewCtaSection />

			{/* Comparison Table Section */}
			<section className="bg-white py-24">
				<div className="container">
					<div className="mb-16 text-center lg:text-left max-w-3xl">
						<p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#D92D92]">Comparison Table</p>
						<h2 className="section-title-h2 text-black">Compare plan limits and capabilities at a glance</h2>
					</div>

					<div className="relative">
						<div className="overflow-x-auto rounded-3xl border border-[#E5E7EB] bg-white">
							<table className="min-w-full divide-y divide-[#E5E7EB]">
								<thead className="bg-[#F9FAFB]">
									<tr className="text-left text-[15px] text-black">
										<th className="px-8 py-6 font-bold">Feature</th>
										<th className="px-8 py-6 font-bold">Free</th>
										<th className="px-8 py-6 font-bold">Basic</th>
										<th className="px-8 py-6 font-bold">Standard</th>
										<th className="px-8 py-6 font-bold">Enterprise</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-[#E5E7EB] text-[14px] text-[#4B5563]">
									{PRICING_COMPARISON_ROWS.slice(0, 7).map((row) => (
										<tr key={row.feature} className="hover:bg-[#F9FAFB]/50 transition-colors">
											<td className="px-8 py-5 font-semibold text-black">{row.feature}</td>
											<td className="px-8 py-5">{row.free}</td>
											<td className="px-8 py-5">{row.basic}</td>
											<td className="px-8 py-5">{row.standard}</td>
											<td className="px-8 py-5">{row.enterprise}</td>
										</tr>
									))}
									<AnimatePresence>
										{isTableExpanded &&
											PRICING_COMPARISON_ROWS.slice(10).map((row) => (
												<motion.tr
													key={row.feature}
													initial={{ opacity: 0, height: 0 }}
													animate={{ opacity: 1, height: "auto" }}
													exit={{ opacity: 0, height: 0 }}
													className="hover:bg-[#F9FAFB]/50 transition-colors overflow-hidden"
												>
													<td className="px-8 py-5 font-semibold text-black">{row.feature}</td>
													<td className="px-8 py-5">{row.free}</td>
													<td className="px-8 py-5">{row.basic}</td>
													<td className="px-8 py-5">{row.standard}</td>
													<td className="px-8 py-5">{row.enterprise}</td>
												</motion.tr>
											))}
									</AnimatePresence>
								</tbody>
							</table>
						</div>

						{!isTableExpanded && (
							<div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full rounded-b-3xl bg-gradient-to-t from-white via-white/80 to-transparent" />
						)}

						<div className="relative z-10 mt-8 flex justify-center">
							<Button
								onClick={() => setIsTableExpanded(!isTableExpanded)}
								variant="outline"
								className="h-[50px] rounded-full border-[#E2E8F0] bg-white px-8 text-[15px] font-semibold text-black hover:bg-[#F8FAFC] shadow-sm"
							>
								{isTableExpanded ? (
									<>
										Show Less <ChevronUp size={20} className="ml-2" />
									</>
								) : (
									<>
										Expand all details <ChevronDown size={20} className="ml-2" />
									</>
								)}
							</Button>
						</div>
					</div>
				</div>
			</section>

			{/* Enterprise Tailored Section */}
			<section className="bg-[#F9FAFB] py-24 border-t border-[#E5E7EB]">
				<div className="container">
					<div className="rounded-[40px] border border-[#E5E7EB] bg-white p-8 md:p-16 shadow-xl shadow-gray-100 overflow-hidden relative">
						<div className="absolute top-0 right-0 w-[300px] h-[300px] bg-linear-to-br from-pink-50 to-purple-50 rounded-full blur-3xl opacity-50 -mr-[150px] -mt-[150px]" />

						<div className="relative z-10 w-full lg:w-3/4">
							<p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#FFA664]">Need a custom setup?</p>
							<h2 className="text-[32px] md:text-[48px] font-bold text-black leading-tight mb-6">
								Enterprise can be tailored around your workflow and limits
							</h2>
							<p className="text-lg text-[#767676] max-w-2xl mb-10 leading-relaxed">
								If you need custom conversation limits, white-label deployment, webhook integrations, or a rollout plan
								for your team, talk to us and we&apos;ll scope the right setup.
							</p>
							<Button
								variant="default"
								className="bg-black hover:bg-gray-800 text-white rounded-full px-10! h-[50px] font-base! font-medium transition-all"
								onClick={() => router.push("/contact-us")}
							>
								Contact Sales <MoveUpRight size={20} className="ml-2" />
							</Button>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
