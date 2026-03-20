"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import FadeInUp from "@/components/Animations/FadeInUp";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { Button } from "@/components/ui/button";
import { IMAGE_URLS } from "@/constants/images.constants";
import { MARKETING_PRICING_PLANS, PRICING_COMPARISON_ROWS, PricingPlanId } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { useAuth } from "@/providers/AuthProvider";
import {
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";
import { CheckIcon, MoveRight } from "lucide-react";
import Image from "next/image";

const formatCurrency = (amount: number): string => `$${amount.toLocaleString("en-US")}`;
const FALLBACK_PLAN_PRICES: Record<Exclude<PricingPlanId, "enterprise">, { monthly: number; yearly: number }> = {
	free: { monthly: 0, yearly: 0 },
	basic: { monthly: 30, yearly: 288 },
	standard: { monthly: 60, yearly: 576 },
};

type PaymentUiState = {
	open: boolean;
	status: SubscriptionCheckoutStatus;
	title: string;
	message: string;
};

type LatestPaymentStatus = {
	status: SubscriptionCheckoutStatus;
	message: string;
	updatedAt: string;
};

const STATUS_TITLES: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "Preparing Checkout",
	checkout_opening: "Opening Checkout",
	checkout_opened: "Awaiting Payment",
	verifying_payment: "Verifying Payment",
	activation_pending: "Activating Subscription",
	completed: "Payment Successful",
	cancelled: "Payment Cancelled",
	failed: "Payment Failed",
};

const INITIAL_PAYMENT_UI_STATE: PaymentUiState = {
	open: false,
	status: "creating_subscription",
	title: STATUS_TITLES.creating_subscription,
	message: "Preparing your subscription...",
};

const FINAL_PAYMENT_STATES: SubscriptionCheckoutStatus[] = ["completed", "cancelled", "failed"];

const STATUS_TEXT_CLASSES: Record<SubscriptionCheckoutStatus, string> = {
	creating_subscription: "text-blue-300",
	checkout_opening: "text-blue-300",
	checkout_opened: "text-blue-300",
	verifying_payment: "text-blue-300",
	activation_pending: "text-amber-300",
	completed: "text-emerald-300",
	cancelled: "text-gray-300",
	failed: "text-rose-300",
};
const CONTACT_TEAM_MESSAGE = "Please contact the team to activate this plan.";

function mapEventToUi(payload: SubscriptionCheckoutStatusPayload): PaymentUiState {
	return {
		open: true,
		status: payload.status,
		title: STATUS_TITLES[payload.status],
		message: payload.message,
	};
}

function hasProviderPlanForCycle(plan: BillingPlan, billingCycle: BillingCycle): boolean {
	const providerPlanId = billingCycle === "monthly" ? plan.razorpayMonthlyPlanId : plan.razorpayYearlyPlanId;
	return typeof providerPlanId === "string" && providerPlanId.trim().length > 0;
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
	const [paymentUi, setPaymentUi] = useState<PaymentUiState>(INITIAL_PAYMENT_UI_STATE);
	const [latestPaymentStatus, setLatestPaymentStatus] = useState<LatestPaymentStatus | null>(null);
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
					? "Free"
					: isEnterprise
						? "Custom"
						: displayAmount !== null
							? formatCurrency(displayAmount)
							: "Pricing unavailable",
				originalPrice: showDiscount ? formatCurrency(originalMonthlyAmount!) : undefined,
				discountBadge: showDiscount ? `Save ${discountPercent}%` : undefined,
				durationLabel: !isFree && !isEnterprise && displayAmount !== null ? `/month` : "",
				actionLabel: isEnterprise ? "Contact Sales" : isFree ? "Start Free" : "Get Started",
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
			setActionPlanId(plan.id);
			setPaymentUi({
				open: true,
				status: "creating_subscription",
				title: STATUS_TITLES.creating_subscription,
				message: "Preparing your subscription...",
			});

			const verified = await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				user,
				cancelCurrent: true,
				onStatusChange: (payload) => {
					setPaymentUi(mapEventToUi(payload));
					setLatestPaymentStatus({
						status: payload.status,
						message: payload.message,
						updatedAt: new Date().toISOString(),
					});
				},
			});

			toast.success(`Subscription activated: ${verified.subscription.planName}`);

			const refreshed = await fetchCurrentSubscription();
			setCurrentSubscription(refreshed);
		} catch (error) {
			const fallbackMessage = error instanceof Error ? error.message : "Failed to complete checkout.";
			const lowered = fallbackMessage.toLowerCase();
			const mappedStatus: SubscriptionCheckoutStatus = lowered.includes("cancel") ? "cancelled" : "failed";
			if (!FINAL_PAYMENT_STATES.includes(paymentUi.status)) {
				setPaymentUi({
					open: true,
					status: mappedStatus,
					title: STATUS_TITLES[mappedStatus],
					message: fallbackMessage,
				});
			}
			setLatestPaymentStatus({
				status: mappedStatus,
				message: fallbackMessage,
				updatedAt: new Date().toISOString(),
			});
			toast.error(fallbackMessage);
		} finally {
			setActionPlanId(null);
		}
	};

	const handlePlanAction = async (planId: PricingPlanId) => {
		const livePlan = plansByName.get(planId);

		if (planId === "enterprise") {
			router.push("/contact-us");
			return;
		}

		if (planId === "free") {
			if (!user) {
				router.push("/signup");
				return;
			}

			toast.info("Your account already includes free access. Upgrade when you are ready.");
			return;
		}

		if (!livePlan) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}

		if (!hasProviderPlanForCycle(livePlan, billingCycle)) {
			toast.info(CONTACT_TEAM_MESSAGE);
			return;
		}

		await onSelectPlan(livePlan);
	};

	return (
		<div className="bg-VariantBlack text-white sec-padding !pb-0">
			<section className="md:border-t border-[#202026]">
				<div className="container">
					{/* Header Section */}
					<div className="flex flex-col md:flex-row justify-between items-start border-b border-l border-r border-[#202026]  p-4 md:p-6 gap-6 pt-[80px] lg:pt-[40px]">
						<div className="md:w-[50%]">
							<FadeInUp delay={0.3}>
								<h1 className="section-title-h2 text-white leading-tight">
									Simple plans for testing, growing, and scaling with Witzo
								</h1>
							</FadeInUp>
						</div>
						<div className="md:w-[40%]">
							<FadeInUp delay={0.5}>
								<p className="text-VariantGray">
									Choose the plan that matches your knowledge base size, conversation volume, and lead capture needs.
								</p>
							</FadeInUp>
						</div>
					</div>

					{/* Toggle Section */}
					<div className="flex justify-center items-center gap-4 border-l border-r border-[#202026] p-6">
						<span className={`text-lg ${billingCycle === "monthly" ? "text-white" : "text-gray-500"}`}>Monthly</span>
						<div
							className="relative w-14 h-7 bg-gray-800 rounded-full cursor-pointer p-1 transition-colors duration-300"
							onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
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
							<span
								className={`text-xs px-2 py-1 rounded-full border transition-all duration-300 ${billingCycle === "yearly" ? "bg-[#AA08FB] text-white border-[#AA08FB]/50" : "bg-gray-800 text-gray-400 border-gray-700"}`}
							>
								20% OFF
							</span>
						</div>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
						{displayPlans.map((plan) => {
							const isBusy = plan.livePlan ? actionPlanId === plan.livePlan.id : false;
							const isDisabled = plan.isCurrent || isBusy || loading;

							return (
								<div
									key={plan.id}
									className={`relative group p-4 lg:p-5 flex flex-col h-full transition-all duration-300 ${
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

									<div className="mb-4 lg:mb-8">
										<FadeInUp delay={0.2}>
											<h3 className="text-[#F5F5F5] text-lg mb-6">{plan.title}</h3>
										</FadeInUp>
										<FadeInUp delay={0.3}>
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
												<span className={`text-[32px] ${plan.isEnterprise ? "text-[#AA08FB]" : "text-white"}`}>
													{plan.priceLabel}
												</span>
												{plan.durationLabel && <span className="text-[#F5F5F5] text-xl">{plan.durationLabel}</span>}
											</div>
											<p className="text-[#D5D5D5] text-[14px] lg:text-[16px] mt-4 leading-relaxed">
												{plan.detailSummary}
											</p>
										</FadeInUp>
									</div>

									<div className="flex flex-col flex-grow">
										<FadeInUp delay={0.4}>
											<div className="mb-7 lg:mb-12">
												<Button
													type="button"
													variant="premium"
													size="premium"
													className={`w-full justify-between px-6 text-base font-normal ${
														isDisabled
															? "pointer-events-auto! cursor-not-allowed! bg-VariantBlack! opacity-100!"
															: plan.isPopular
																? "bg-[#673EE6]! hover:bg-[#5229C8]! border-[#673EE6]! hover:border-[#5229C8]! shadow-none! before:hidden!"
																: ""
													} `}
													onClick={() => void handlePlanAction(plan.id)}
													disabled={isDisabled}
												>
													{plan.isCurrent ? "Current Plan" : isBusy ? "Processing..." : plan.actionLabel}
													<MoveUpRight size={18} />
												</Button>
											</div>
										</FadeInUp>

										<div className="relative flex items-center justify-center mb-8">
											<div className="absolute inset-0 flex items-center">
												<div className="w-full border-t border-white/40"></div>
											</div>
											<span className="relative px-4 bg-[#0C0B14] rounded-[50px] mx-2 text-[14px] text-[#D5D5D5]">
												{plan.includedLabel}
											</span>
										</div>

										<ul className="space-y-2 lg:space-y-4">
											{plan.detailHighlights.map((feature, i) => (
												<FadeInUp key={i} delay={0.5}>
													<li className="flex gap-2 lg:gap-3 items-start text-[#D5D5D5]">
														<CheckIcon size={18} className="mt-1 shrink-0 text-white" />
														<span className="text-[14px] lg:text-[15px] ">{feature}</span>
													</li>
												</FadeInUp>
											))}
										</ul>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>

			<section className="border-t border-[#202026]">
				<div className="container">
					<div className="p-8 px-4 lg:px-10 border-l border-b border-r border-[#202026] bg-linear-to-r from-transparent via-gray-900/50 to-transparent flex flex-col lg:flex-row justify-between items-center gap-8">
						<div className="flex flex-col lg:flex-row items-center justify-self-auto gap-4 relative">
							<FadeInUp delay={0.3}>
								<h3 className="section-title-h2 text-white !font-normal">
									You Don&apos;t Just Get <br /> a Platform. You Get a Crew.
								</h3>
								<p className="text-VariantGray mt-2 w-full lg:w-[60%]">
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
							<Button
								variant="premium"
								size="premium"
								className="font-normal text-base"
								onClick={() => router.push("/contact-us")}
							>
								Chat with our Experts <MoveRight size={18} />
							</Button>
						</FadeInUp>
					</div>
				</div>
			</section>

			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026] px-4 py-8 md:py-16 md:px-10">
						<div className="mb-8 max-w-3xl">
							<p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#FFA664]">Comparison Table</p>
							<h2 className="section-title-h2 !font-normal text-white">
								Compare plan limits and capabilities at a glance
							</h2>
						</div>
						<div className="relative">
							<div className="overflow-x-auto rounded-2xl border border-[#202026] bg-[#08070E]">
								<table className="min-w-full divide-y divide-[#202026]">
									<thead>
										<tr className="text-left text-sm text-white">
											<th className="px-5 py-4 font-medium">Feature</th>
											<th className="px-5 py-4 font-medium">Free</th>
											<th className="px-5 py-4 font-medium">Basic</th>
											<th className="px-5 py-4 font-medium">Standard</th>
											<th className="px-5 py-4 font-medium">Enterprise</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-[#202026] text-sm text-VariantGray">
										{PRICING_COMPARISON_ROWS.slice(0, 7).map((row) => (
											<tr key={row.feature}>
												<td className="px-5 py-4 font-medium text-white">{row.feature}</td>
												<td className="px-5 py-4">{row.free}</td>
												<td className="px-5 py-4">{row.basic}</td>
												<td className="px-5 py-4">{row.standard}</td>
												<td className="px-5 py-4">{row.enterprise}</td>
											</tr>
										))}
										<AnimatePresence>
											{isTableExpanded &&
												PRICING_COMPARISON_ROWS.slice(7).map((row) => (
													<motion.tr
														key={row.feature}
														initial={{ opacity: 0, height: 0 }}
														animate={{ opacity: 1, height: "auto" }}
														exit={{ opacity: 0, height: 0 }}
														transition={{ duration: 0.3, ease: "easeInOut" }}
														className="overflow-hidden"
													>
														<td className="px-5 py-4 font-medium text-white">{row.feature}</td>
														<td className="px-5 py-4">{row.free}</td>
														<td className="px-5 py-4">{row.basic}</td>
														<td className="px-5 py-4">{row.standard}</td>
														<td className="px-5 py-4">{row.enterprise}</td>
													</motion.tr>
												))}
										</AnimatePresence>
									</tbody>
								</table>
							</div>
							<AnimatePresence>
								{!isTableExpanded && (
									<motion.div
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
										className="pointer-events-none absolute bottom-0 left-0 h-40 w-full rounded-b-2xl bg-gradient-to-t from-[#08070E] via-[#08070E]/80 to-transparent"
									/>
								)}
							</AnimatePresence>
						</div>
						<div className="relative z-10 mt-4 flex justify-center">
							<Button
								onClick={() => setIsTableExpanded(!isTableExpanded)}
								className="h-[44px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-6 text-[14px] font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
							>
								{isTableExpanded ? (
									<>
										Show Less <ChevronUp size={18} className="ml-2" />
									</>
								) : (
									<>
										Expand details <ChevronDown size={18} className="ml-2" />
									</>
								)}
							</Button>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className="container">
					<div className="border-x border-[#202026] px-4 py-8 md:py-16 md:px-10">
						<div className="rounded-[5px] md:border border-[#202026] bg-[#08070E] p-4 md:p-10">
							<p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#FFA664]">Need a custom setup?</p>
							<h2 className="section-title-h2 text-white">
								Enterprise can be tailored around your workflow and limits
							</h2>
							<p className="mt-4 max-w-3xl text-base text-VariantGray">
								If you need custom conversation limits, white-label deployment, webhook integrations, or a rollout plan
								for your team, talk to us and we&apos;ll scope the right setup.
							</p>
							<div className="mt-8">
								<Button
									variant="premium"
									size="premium"
									className="px-8 text-base font-normal"
									onClick={() => router.push("/contact-us")}
								>
									Contact Sales <MoveUpRight size={18} />
								</Button>
							</div>
						</div>
					</div>
				</div>
			</section>

			<PaymentStatusModal
				open={paymentUi.open}
				status={paymentUi.status}
				title={paymentUi.title}
				message={paymentUi.message}
				onClose={() =>
					setPaymentUi((prev) => ({
						...prev,
						open: false,
					}))
				}
			/>
		</div>
	);
}
