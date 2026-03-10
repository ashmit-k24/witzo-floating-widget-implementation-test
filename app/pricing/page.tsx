"use client";

import { MoveUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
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
		<div className="bg-VariantBlack text-white">
			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026] px-6 py-12 md:px-10 md:py-14">
						<div className="flex flex-col gap-6 mt-[65px]">
							<div className="max-w-3xl">
								<p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#FFA664]">Pricing</p>
								<h1 className="section-title-h1 text-white">
									Simple plans for testing, growing, and scaling with Witzo
								</h1>
								<p className="mt-5 max-w-2xl text-base text-VariantGray md:text-lg">
									Choose the plan that matches your knowledge base size, conversation volume, and lead capture needs.
									Live pricing stays connected to your active billing setup.
								</p>
							</div>
						</div>
						{latestPaymentStatus ? (
							<p className={`mt-5 text-xs font-medium ${STATUS_TEXT_CLASSES[latestPaymentStatus.status]}`}>
								Latest payment: {STATUS_TITLES[latestPaymentStatus.status]} (
								{new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
							</p>
						) : null}
						{plansError ? <p className="mt-4 text-sm text-red-300">{plansError}</p> : null}
					</div>
				</div>
			</section>

			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026]">
						<div className="flex justify-center border-b border-[#202026] px-6 py-5 md:px-10">
							<div className="rounded-2xl border border-[#202026] bg-[#08070E] p-2">
								<div className="inline-flex items-center gap-2">
									<button
										type="button"
										onClick={() => setBillingCycle("monthly")}
										className={`rounded-xl px-4 py-2 text-sm transition-colors ${
											billingCycle === "monthly" ? "bg-white text-black" : "text-VariantGray"
										}`}
									>
										Monthly
									</button>
									<button
										type="button"
										onClick={() => setBillingCycle("yearly")}
										className={`rounded-xl px-4 py-2 text-sm transition-colors ${
											billingCycle === "yearly" ? "bg-white text-black" : "text-VariantGray"
										}`}
									>
										Yearly
									</button>
								</div>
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
										className="flex h-full flex-col border-b border-[#202026] p-6 md:border-b-0 md:border-r md:last:border-r-0 lg:p-8"
									>
										{plan.isPopular ? (
											<div className="mb-5 inline-flex w-fit rounded-full border border-[#202026] bg-[#101014] px-3 py-1 text-xs text-[#FFA664]">
												Most Popular
											</div>
										) : (
											<div className="mb-5 h-[30px]" />
										)}
										<h2 className="text-2xl font-semibold text-white">{plan.title}</h2>
										<p className="mt-3 text-sm text-[#FFA664]">{plan.detailSummary}</p>
										<div className="mt-6 flex items-baseline gap-2">
											<span
												className={`section-title-h2 ${plan.id === "enterprise" ? "text-[#AA08FB]" : "text-white"}`}
											>
												{plan.priceLabel}
											</span>
											{plan.durationLabel ? (
												<span className="text-lg text-VariantGray">{plan.durationLabel}</span>
											) : null}
										</div>
										{plan.isCurrent ? <p className="mt-3 text-xs font-medium text-emerald-300">Current plan</p> : null}
										<ul className="mt-8 space-y-3 text-sm text-VariantGray">
											{plan.detailHighlights.map((feature) => (
												<li key={feature} className="flex items-start gap-3">
													<span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-white" />
													<span>{feature}</span>
												</li>
											))}
										</ul>
										<div className="mt-8">
											<Button
												type="button"
												variant="premium"
												size="premium"
												className="w-full justify-between px-6 text-base font-normal"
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
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</section>

			<section className="border-b border-[#202026]">
				<div className="container">
					<div className="border-x border-[#202026] px-6 py-16 md:px-10">
						<div className="mb-8 max-w-3xl">
							<p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#FFA664]">Comparison Table</p>
							<h2 className="section-title-h2 text-white">Compare plan limits and capabilities at a glance</h2>
						</div>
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
									{PRICING_COMPARISON_ROWS.map((row) => (
										<tr key={row.feature}>
											<td className="px-5 py-4 font-medium text-white">{row.feature}</td>
											<td className="px-5 py-4">{row.free}</td>
											<td className="px-5 py-4">{row.basic}</td>
											<td className="px-5 py-4">{row.standard}</td>
											<td className="px-5 py-4">{row.enterprise}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className="container">
					<div className="border-x border-[#202026] px-6 py-16 md:px-10">
						<div className="rounded-3xl border border-[#202026] bg-[#08070E] p-8 md:p-10">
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
					<div className="border-x border-[#202026] h-[100px] lg:h-[160px]" />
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
