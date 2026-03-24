"use client";

import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import { useAuth } from "@/providers/AuthProvider";
import {
	cancelUserSubscription,
	fetchBillingPlans,
	fetchCurrentSubscription,
	openPaddleTransactionCheckout,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";
import {
	ArrowRight,
	Calendar,
	CheckCircle2,
	Clock,
	CreditCard,
	Loader2,
	ShieldCheck,
	XCircle,
	Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

const formatCurrency = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

const formatDate = (value: string | null): string =>
	value
		? new Date(value).toLocaleDateString(undefined, {
				year: "numeric",
				month: "short",
				day: "numeric",
			})
		: "-";

const hasProviderPlanForCycle = (plan: BillingPlan, billingCycle: BillingCycle): boolean => {
	const priceId = billingCycle === "monthly" ? plan.paddleMonthlyPriceId : plan.paddleYearlyPriceId;
	return typeof priceId === "string" && priceId.trim().length > 0;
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

const getPlanFeatures = (features: unknown): string[] => {
	if (Array.isArray(features)) {
		return features.map((feature) => String(feature));
	}

	if (features && typeof features === "object") {
		const featureObject = features as Record<string, unknown>;
		const featureList = Array.isArray(featureObject.items)
			? featureObject.items
			: Array.isArray(featureObject.features)
				? featureObject.features
				: [];

		return featureList.map((feature) => String(feature));
	}

	return [];
};

const STATUS_TITLES: Record<SubscriptionCheckoutStatus, string> = {
	loading_checkout: "Preparing Checkout",
	checkout_opening: "Opening Checkout",
	checkout_opened: "Awaiting Payment",
	activation_pending: "Activating Subscription",
	completed: "Payment Successful",
	cancelled: "Payment Cancelled",
	failed: "Payment Failed",
};

const INITIAL_PAYMENT_UI_STATE: PaymentUiState = {
	open: false,
	status: "loading_checkout",
	title: STATUS_TITLES.loading_checkout,
	message: "Preparing your subscription...",
};

const FINAL_PAYMENT_STATES: SubscriptionCheckoutStatus[] = ["completed", "cancelled", "failed"];

const STATUS_TEXT_CLASSES: Record<SubscriptionCheckoutStatus, string> = {
	loading_checkout: "text-blue-500",
	checkout_opening: "text-blue-500",
	checkout_opened: "text-blue-500",
	activation_pending: "text-amber-500",
	completed: "text-emerald-500",
	cancelled: "text-gray-500",
	failed: "text-rose-500",
};

function mapEventToUi(payload: SubscriptionCheckoutStatusPayload): PaymentUiState {
	return {
		open: true,
		status: payload.status,
		title: STATUS_TITLES[payload.status],
		message: payload.message,
	};
}

export default function SubscriptionDashboardPage() {
	const { user } = useAuth();
	const searchParams = useSearchParams();
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [current, setCurrent] = useState<CurrentSubscriptionData | null>(null);
	const [loading, setLoading] = useState(true);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [cancelLoading, setCancelLoading] = useState(false);
	const [paymentUi, setPaymentUi] = useState<PaymentUiState>(INITIAL_PAYMENT_UI_STATE);
	const [latestPaymentStatus, setLatestPaymentStatus] = useState<LatestPaymentStatus | null>(null);

	const loadData = async () => {
		try {
			setLoading(true);
			const [fetchedPlans, currentSub] = await Promise.all([fetchBillingPlans(), fetchCurrentSubscription()]);
			setPlans(fetchedPlans);
			setCurrent(currentSub);
			if (currentSub.subscription) {
				setBillingCycle(currentSub.subscription.billingCycle);
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to load subscription data.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (user) {
			void loadData();
		}
	}, [user]);

	// Detect Paddle hosted checkout return: open overlay with the transaction ID
	useEffect(() => {
		const ptxn = searchParams.get("_ptxn");
		if (!ptxn) return;

		// Remove _ptxn from URL without triggering a navigation
		const url = new URL(window.location.href);
		url.searchParams.delete("_ptxn");
		window.history.replaceState({}, "", url.toString());

		setPaymentUi({
			open: true,
			status: "checkout_opening",
			title: STATUS_TITLES.checkout_opening,
			message: "Loading payment form...",
		});

		void openPaddleTransactionCheckout(ptxn, (payload) => {
			setPaymentUi(mapEventToUi(payload));
			setLatestPaymentStatus({ status: payload.status, message: payload.message, updatedAt: new Date().toISOString() });
			if (payload.status === "completed") {
				void loadData();
			}
		}).catch((error) => {
			const message = error instanceof Error ? error.message : "Payment failed.";
			setPaymentUi({ open: true, status: "failed", title: STATUS_TITLES.failed, message });
		});
	}, [searchParams]);

	const orderedPlans = useMemo(() => {
		const order: Record<string, number> = {
			free: 1,
			basic: 2,
			standard: 3,
			enterprise: 4,
		};
		return [...plans].sort((a, b) => (order[a.name] ?? 99) - (order[b.name] ?? 99));
	}, [plans]);

	const currentPlanName = current?.currentPlan?.name ?? user?.plan_type ?? "free";
	const subscription = current?.subscription ?? null;
	const hasScheduledCancellation = Boolean(subscription?.cancelAtCycleEnd);

	const handleChoosePlan = async (plan: BillingPlan) => {
		if (!user) {
			toast.error("Please log in to manage subscription.");
			return;
		}
		if (plan.name === "free") {
			toast.info("Free plan does not require checkout.");
			return;
		}
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.error(`The ${plan.name} plan is not available for ${billingCycle} billing yet.`);
			return;
		}
		try {
			setActionPlanId(plan.id);
			setPaymentUi({
				open: true,
				status: "loading_checkout",
				title: STATUS_TITLES.loading_checkout,
				message: "Preparing your subscription...",
			});
			await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				onStatusChange: (payload) => {
					setPaymentUi(mapEventToUi(payload));
					setLatestPaymentStatus({
						status: payload.status,
						message: payload.message,
						updatedAt: new Date().toISOString(),
					});
				},
			});
		} catch (error) {
			const fallbackMessage = error instanceof Error ? error.message : "Failed to update subscription.";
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

	const handleCancel = async () => {
		if (!subscription) {
			toast.error("No active subscription found.");
			return;
		}
		if (subscription.cancelAtCycleEnd) {
			toast.info("Cancellation is already scheduled for cycle end.");
			return;
		}

		try {
			setCancelLoading(true);
			await cancelUserSubscription(true);
			toast.success("Subscription will be cancelled at cycle end.");
			setLatestPaymentStatus({
				status: "cancelled",
				message: "Subscription cancellation scheduled.",
				updatedAt: new Date().toISOString(),
			});
			setPaymentUi({
				open: true,
				status: "cancelled",
				title: "Cancellation Scheduled",
				message: "Auto-renew is now off. Your subscription will end on the next billing date.",
			});
			await loadData();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to cancel subscription.");
		} finally {
			setCancelLoading(false);
		}
	};

	if (!user) {
		return (
			<div className="flex h-full items-center justify-center p-8">
				<div className="rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm">
					<p className="text-gray-600">Please login to view subscription details.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="OverflowPanel px-2">
			<div className="mx-auto bg-white dark:bg-[#0A0A0A] px-5 dark:border-[#2A2A2A] pb-7.5 pb-[40px] rounded-[5px]">
				<div className="pt-7.5">
					<div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10">
						<div>
							<h1 className="!text-[24px] lg:text-[36px]! !font-normal dark:text-white text-[#202224]">
								Subscription Management
							</h1>
							<p className="dark:text-white/60 text-base !mb-0 mt-1">
								Manage your billing, plans, and track your subscription status
							</p>
						</div>

						{latestPaymentStatus && (
							<div className="flex items-start gap-2 rounded-full border border-gray-200 bg-gray-50/50 dark:bg-[#121212] dark:border-[#2A2A2A] px-4 py-2">
								<div
									className={`h-2.5 w-2.5 mt-1 rounded-full animate-pulse ${
										latestPaymentStatus.status === "completed"
											? "bg-emerald-500"
											: latestPaymentStatus.status === "failed"
												? "bg-rose-500"
												: "bg-blue-500"
									}`}
								/>
								<p className="text-xs !mb-0 font-medium text-gray-600 dark:text-white/70">
									Last Activity: <br />
									<span className={STATUS_TEXT_CLASSES[latestPaymentStatus.status]}>
										{STATUS_TITLES[latestPaymentStatus.status]}
									</span>
									<span className="ml-1 text-gray-400">
										({new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
									</span>
								</p>
							</div>
						)}
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
						{/* Current Plan Details Card */}
						<div className="lg:col-span-2 rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-3">
									<div className="rounded-xl p-2 bg-[#8280FF]/11">
										<ShieldCheck strokeWidth={1} className="h-6 w-6 text-[#8280FF]" />
									</div>
									<h2 className="text-[20px] dark:text-white">Active Subscription</h2>
								</div>
								{!loading && subscription && (
									<button
										onClick={() => void handleCancel()}
										disabled={cancelLoading || hasScheduledCancellation}
										className="text-sm font-medium text-rose-500 hover:text-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
									>
										{cancelLoading
											? "Processing..."
											: hasScheduledCancellation
												? "Cancellation Scheduled"
												: "Cancel Plan"}
									</button>
								)}
							</div>

							{loading ? (
								<div className="flex items-center justify-center py-10">
									<Loader2 className="h-8 w-8 animate-spin text-[#8280FF]" />
								</div>
							) : (
								<div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
									<div className="space-y-4">
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Current Plan</p>
											<p className="text-xl capitalize dark:text-white">{currentPlanName}</p>
										</div>
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Billing Interval</p>
											<p className="text-lg dark:text-white capitalize">{subscription?.billingCycle ?? "None"}</p>
										</div>
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Auto Renew</p>
											<div className="flex items-center gap-2">
												{subscription?.autoRenew ? (
													<>
														<CheckCircle2 size={16} className="text-emerald-500" />
														<span className="font-semibold text-emerald-500">Enabled</span>
													</>
												) : (
													<>
														<XCircle size={16} className="text-rose-500" />
														<span className="font-semibold text-rose-500">Disabled</span>
													</>
												)}
											</div>
										</div>
									</div>
									<div className="space-y-4">
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Next Billing Date</p>
											<p className="text-lg dark:text-white">{formatDate(subscription?.nextBillingDate ?? null)}</p>
										</div>
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Subscription Status</p>
											<span
												className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
													subscription?.status === "active"
														? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400"
														: "bg-gray-100 text-gray-800 dark:bg-white/5 dark:text-white/70"
												}`}
											>
												{subscription?.status ?? "Inactive"}
											</span>
										</div>
										<div>
											<p className="text-sm dark:text-white/60 mb-1">Subscription ID</p>
											<p
												className="text-sm font-mono dark:text-white/80 truncate max-w-[200px]"
												title={subscription?.paddleSubscriptionId ?? undefined}
											>
												{subscription?.paddleSubscriptionId ?? "-"}
											</p>
										</div>
									</div>
								</div>
							)}
						</div>

						{/* Quick Stats or Billing Info Card */}
						<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
							<h3 className="text-[20px] dark:text-white mb-6">Billing Info</h3>
							<div className="space-y-6">
								<div className="flex items-start gap-3">
									<div className="rounded-xl p-2 bg-[#4AD991]/11">
										<CreditCard strokeWidth={1} className="h-5 w-5 text-[#4AD991]" />
									</div>
									<div>
										<p className="text-sm font-medium dark:text-white">Payment Method</p>
										<p className="text-xs dark:text-white/60 truncate">Paddle Secure Billing</p>
									</div>
								</div>

								<div className="flex items-start gap-3">
									<div className="rounded-xl p-2 bg-[#3F90FF]/11">
										<Calendar strokeWidth={1} className="h-5 w-5 text-[#3F90FF]" />
									</div>
									<div>
										<p className="text-sm font-medium dark:text-white">Billing Cycle</p>
										<div className="mt-2 inline-flex bg-white dark:bg-[#1A1A1A] p-1 rounded-md border dark:border-[#2A2A2A]">
											<button
												onClick={() => setBillingCycle("monthly")}
												className={`px-3 py-1 text-xs rounded transition-all ${billingCycle === "monthly" ? "bg-black text-white dark:bg-white dark:text-black font-bold" : "text-gray-500 dark:text-white/40"}`}
											>
												Monthly
											</button>
											<button
												onClick={() => setBillingCycle("yearly")}
												className={`px-3 py-1 text-xs rounded transition-all ${billingCycle === "yearly" ? "bg-black text-white dark:bg-white dark:text-black font-bold" : "text-gray-500 dark:text-white/40"}`}
											>
												Yearly
											</button>
										</div>
									</div>
								</div>

								<div className="mt-4 p-4 rounded-md border border-amber-200/50 bg-amber-50/20 dark:border-amber-500/20 dark:bg-amber-500/5 flex gap-3">
									<Clock className="h-5 w-5 text-amber-500 shrink-0 mt-1" />
									<p className="!mb-0 text-xs text-amber-700 dark:text-amber-500/80 leading-relaxed">
										Annual plans save up to 20% on the total subscription cost.
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Plans Grid */}
					<div className="mt-12 mb-8">
						<div className="flex items-center justify-between gap-2 mb-8">
							<div className="flex items-center gap-2">
								<Zap strokeWidth={1} className="h-6 w-6 text-[#FEC53D]" />
								<h2 className="text-[24px] dark:text-white">Upgrade Your Plan</h2>
							</div>
							<div>
								<div className="mt-2 inline-flex bg-white dark:bg-[#1A1A1A] p-1 rounded-md border dark:border-[#2A2A2A]">
									<button
										onClick={() => setBillingCycle("monthly")}
										className={`px-3 py-1 text-xs rounded transition-all ${billingCycle === "monthly" ? "bg-black text-white dark:bg-white dark:text-black font-bold" : "text-gray-500 dark:text-white/40"}`}
									>
										Monthly
									</button>
									<button
										onClick={() => setBillingCycle("yearly")}
										className={`px-3 py-1 text-xs rounded transition-all ${billingCycle === "yearly" ? "bg-black text-white dark:bg-white dark:text-black font-bold" : "text-gray-500 dark:text-white/40"}`}
									>
										Yearly
									</button>
								</div>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 mt-10">
							{orderedPlans.map((plan) => {
								const rawPrice = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
								const price = getHardcodedPlanPrice(plan.name, billingCycle, rawPrice) ?? 0;
								const isCurrent = plan.name === currentPlanName;
								const features = getPlanFeatures(plan.features);

								return (
									<div
										key={plan.id}
										className={`group relative rounded-[5px] bg-white dark:bg-[#121212] border px-4 pt-6 pb-4 transition-all duration-300 hover:shadow-xl ${
											isCurrent
												? "border-[#8280FF] ring-[0.5px] ring-[#8280FF]"
												: "border-gray-200 dark:border-[#2A2A2A]"
										}`}
									>
										{isCurrent && (
											<div className="absolute -top-3 left-6 bg-[#8280FF] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
												Active Now
											</div>
										)}

										<div className="mb-2">
											<h3 className="text-xl capitalize dark:text-white mb-2">{plan.name}</h3>
											<p className="text-sm dark:text-white/60 min-h-[40px] leading-relaxed">{plan.description}</p>
										</div>

										<div className="mb-8">
											<div className="flex items-baseline gap-1">
												<h3 className="text-[24px] xl:text-[28px] 2xl:text-[32px] font-normal dark:text-white">
													{formatCurrency(price)}
												</h3>
												<span className="text-sm dark:text-white/40">/{billingCycle === "monthly" ? "mo" : "yr"}</span>
											</div>
										</div>

										<div className="space-y-4 mb-8">
											{features.slice(0, 5).map((feature, idx: number) => (
												<div key={idx} className="flex items-start gap-3">
													<div className="mt-1 shrink-0 h-4 w-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
														<CheckCircle2 className="h-3 w-3 text-emerald-500" />
													</div>
													<span className="text-sm dark:text-white/70">{feature}</span>
												</div>
											))}
											{features.length > 5 && (
												<p className="text-xs text-[#8280FF] font-medium">+ Many more features</p>
											)}
										</div>

										<button
											onClick={() => void handleChoosePlan(plan)}
											disabled={isCurrent || actionPlanId === plan.id}
											className={`w-full py-3 rounded-[5px] text-sm font-bold transition-all flex items-center justify-center gap-2 ${
												isCurrent
													? "bg-[#8280FF]/11 text-[#8280FF] cursor-default"
													: "bg-black text-white dark:bg-white dark:text-black hover:opacity-90 active:scale-[0.98]"
											}`}
										>
											{isCurrent ? (
												<>
													<CheckCircle2 size={16} /> Current Plan
												</>
											) : actionPlanId === plan.id ? (
												<>
													<Loader2 size={16} className="animate-spin" /> Processing
												</>
											) : (
												<>
													Upgrade Now <ArrowRight size={16} />
												</>
											)}
										</button>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>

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
