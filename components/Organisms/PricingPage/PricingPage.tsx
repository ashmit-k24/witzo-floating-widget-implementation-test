"use client";

import { ChevronDown, ChevronUp, MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";

import AuthModal from "@/components/Molecules/AuthModal/AuthModal";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { Button } from "@/components/ui/button";
import { MARKETING_PRICING_PLANS, PRICING_COMPARISON_ROWS, PricingPlanId } from "@/data/content/pricing";
import { useAuth } from "@/providers/AuthProvider";
import {
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";
import FadeInUp from "@/components/Animations/FadeInUp";
import { CheckIcon, MoveRight } from "lucide-react";
import Image from "next/image";
import { IMAGE_URLS } from "@/constants/images.constants";

const formatCurrency = (amount: number): string => `INR ${amount.toLocaleString("en-IN")}`;
const FALLBACK_PLAN_PRICES: Record<Exclude<PricingPlanId, "enterprise">, { monthly: number; yearly: number }> = {
	free: { monthly: 0, yearly: 0 },
	basic: { monthly: 2000, yearly: 20000 },
	standard: { monthly: 6000, yearly: 60000 },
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
	const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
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
			const fallbackPrice =
				marketingPlan.id === "enterprise" ? null : FALLBACK_PLAN_PRICES[marketingPlan.id][billingCycle];
			const price = livePlan
				? billingCycle === "monthly"
					? livePlan.monthlyPrice
					: livePlan.yearlyPrice
				: fallbackPrice;
			const isFree = marketingPlan.id === "free";
			const isEnterprise = marketingPlan.id === "enterprise";

			return {
				...marketingPlan,
				livePlan,
				isCurrent: currentPlanName === marketingPlan.id,
				isEnterprise,
				priceLabel: isFree
					? "Free"
					: isEnterprise
						? "Custom"
						: price !== null
							? formatCurrency(price)
							: "Pricing unavailable",
				durationLabel:
					!isFree && !isEnterprise && price !== null ? `/${billingCycle === "monthly" ? "month" : "year"}` : "",
				actionLabel: isEnterprise
					? "Contact Sales"
					: isFree
						? "Start Free"
						: marketingPlan.id === "basic"
							? "Choose Basic"
							: "Choose Standard",
				checkoutAvailable: livePlan ? hasProviderPlanForCycle(livePlan, billingCycle) : false,
			};
		});
	}, [billingCycle, currentPlanName, plansByName]);

	const onSelectPlan = async (plan: BillingPlan) => {
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.error(`The ${plan.name} plan is not available for ${billingCycle} billing yet.`);
			return;
		}
		if (!user) {
			setIsAuthModalOpen(true);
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
				setIsAuthModalOpen(true);
				return;
			}

			toast.info("Your account already includes free access. Upgrade when you are ready.");
			return;
		}

		if (!livePlan) {
			toast.error("Pricing is not available right now. Please try again shortly.");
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
							<span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded-full border border-gray-700">
								20% OFF
							</span>
						</div>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
						{displayPlans.map((plan) => {
							const isBusy = plan.livePlan ? actionPlanId === plan.livePlan.id : false;
							const isDisabled =
								plan.isCurrent ||
								((plan.id === "basic" || plan.id === "standard") && (!plan.checkoutAvailable || isBusy)) ||
								loading;

							return (
								<div
									key={plan.id}
									className="relative group p-4 lg:p-8 border border-b-0 border-[#202026] flex flex-col h-full transition-all duration-300"
								>
									{plan.isPopular && (
										<div className="absolute top-4 right-4 bg-VariantBlack text-VariantGray text-xs px-3 py-1 rounded-full border border-[#202026]">
											Popular
										</div>
									)}

									<div className="mb-4 lg:mb-8">
										<FadeInUp delay={0.2}>
											<h3 className="text-[#F5F5F5] text-lg mb-6">{plan.title}</h3>
										</FadeInUp>
										<FadeInUp delay={0.3}>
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
													className={`w-full justify-between px-6 text-base font-normal ${isDisabled && "!pointer-events-auto !cursor-not-allowed !bg-VariantBlack !opacity-100"} `}
													onClick={() => void handlePlanAction(plan.id)}
													disabled={isDisabled}
												>
													{plan.isCurrent
														? "Current Plan"
														: isBusy
															? "Processing..."
															: (plan.id === "basic" || plan.id === "standard") && !plan.checkoutAvailable
																? "Unavailable"
																: plan.actionLabel}
													<MoveUpRight size={18} />
												</Button>
											</div>
										</FadeInUp>

										<div className="relative flex items-center justify-center mb-8">
											<div className="absolute inset-0 flex items-center">
												<div className="w-full border-t border-[#202026]"></div>
											</div>
											<span className="relative px-4 bg-[#0C0B14] text-[14px] text-[#D5D5D5]">
												{plan.includedLabel}
											</span>
										</div>

										<ul className="space-y-2 lg:space-y-4">
											{plan.detailHighlights.map((feature, i) => (
												<FadeInUp key={i} delay={0.5}>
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
						})}
					</div>
				</div>
			</section>

			<section className="border-t border-[#202026]">
				<div className="container">
					<div className="p-8 px-4 lg:px-10 border-l border-b border-r border-[#202026] bg-gradient-to-r from-transparent via-gray-900/50 to-transparent flex flex-col lg:flex-row justify-between items-center gap-8">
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

			<AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} mode="signup" />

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
