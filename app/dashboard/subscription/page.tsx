"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
import { useAuth } from "@/providers/AuthProvider";
import {
	cancelUserSubscription,
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	SubscriptionCheckoutStatus,
	SubscriptionCheckoutStatusPayload,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

const formatCurrency = (amount: number): string => `INR ${amount.toLocaleString("en-IN")}`;

const formatDate = (value: string | null): string => (value ? new Date(value).toLocaleDateString() : "-");

const hasProviderPlanForCycle = (plan: BillingPlan, billingCycle: BillingCycle): boolean => {
	const providerPlanId = billingCycle === "monthly" ? plan.razorpayMonthlyPlanId : plan.razorpayYearlyPlanId;
	return typeof providerPlanId === "string" && providerPlanId.trim().length > 0;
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
	creating_subscription: "text-blue-700",
	checkout_opening: "text-blue-700",
	checkout_opened: "text-blue-700",
	verifying_payment: "text-blue-700",
	activation_pending: "text-amber-700",
	completed: "text-emerald-700",
	cancelled: "text-gray-700",
	failed: "text-rose-700",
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

	const orderedPlans = useMemo(() => {
		const order: Record<string, number> = {
			free: 1,
			basic: 2,
			enterprise: 3,
		};
		return [...plans].sort((a, b) => (order[a.name] ?? 99) - (order[b.name] ?? 99));
	}, [plans]);

	const currentPlanName = current?.currentPlan?.name ?? user?.plan_type ?? "free";
	const subscription = current?.subscription ?? null;
	const hasScheduledCancellation = Boolean(subscription?.cancelAtCycleEnd);
	const subscriptionStatusLabel = hasScheduledCancellation
		? `${subscription?.status ?? "active"} (cancels at period end)`
		: (subscription?.status ?? "free");
	const renewalLabel = subscription ? (subscription.autoRenew ? "On" : "Off") : "-";
	const cancellationLabel = subscription ? (hasScheduledCancellation ? "Scheduled" : "Not scheduled") : "-";
	const effectiveEndDate = hasScheduledCancellation
		? (subscription?.nextBillingDate ?? subscription?.endDate ?? null)
		: (subscription?.endDate ?? null);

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
				status: "creating_subscription",
				title: STATUS_TITLES.creating_subscription,
				message: "Preparing your subscription...",
			});
			await startSubscriptionCheckout({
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
			toast.success("Subscription updated successfully.");
			await loadData();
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
			<div className="rounded-lg border border-gray-200 bg-white p-5">Please login to view subscription details.</div>
		);
	}

	return (
		<div className="space-y-6">
			<div className="rounded-xl border border-gray-200 bg-white p-5">
				<h1 className="text-xl font-semibold text-gray-900">Subscription</h1>
				{latestPaymentStatus ? (
					<p className={`mt-2 text-xs font-medium ${STATUS_TEXT_CLASSES[latestPaymentStatus.status]}`}>
						Latest payment: {STATUS_TITLES[latestPaymentStatus.status]} (
						{new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
					</p>
				) : null}
				{loading ? (
					<p className="mt-2 text-sm text-gray-600">Loading...</p>
				) : (
					<div className="mt-3 grid gap-2 text-sm text-gray-700 md:grid-cols-2">
						<p>
							<span className="font-medium">Current Plan:</span> {currentPlanName}
						</p>
						<p>
							<span className="font-medium">Billing Cycle:</span> {subscription?.billingCycle ?? "-"}
						</p>
						<p>
							<span className="font-medium">Subscription Status:</span> {subscriptionStatusLabel}
						</p>
						<p>
							<span className="font-medium">Next Billing Date:</span>{" "}
							{formatDate(subscription?.nextBillingDate ?? null)}
						</p>
						<p>
							<span className="font-medium">Auto Renew:</span> {renewalLabel}
						</p>
						<p>
							<span className="font-medium">Cancellation:</span> {cancellationLabel}
						</p>
						<p>
							<span className="font-medium">Effective End Date:</span> {formatDate(effectiveEndDate)}
						</p>
						<p className="truncate">
							<span className="font-medium">Subscription ID:</span> {subscription?.razorpaySubscriptionId ?? "-"}
						</p>
					</div>
				)}

				<div className="mt-4 flex flex-wrap gap-2">
					<div className="inline-flex rounded-lg border border-gray-300 p-1">
						<button
							type="button"
							onClick={() => setBillingCycle("monthly")}
							className={`rounded-md px-3 py-1 text-sm ${billingCycle === "monthly" ? "bg-gray-900 text-white" : "text-gray-700"}`}
						>
							Monthly
						</button>
						<button
							type="button"
							onClick={() => setBillingCycle("yearly")}
							className={`rounded-md px-3 py-1 text-sm ${billingCycle === "yearly" ? "bg-gray-900 text-white" : "text-gray-700"}`}
						>
							Yearly
						</button>
					</div>
					{subscription ? (
						<button
							type="button"
							onClick={() => void handleCancel()}
							disabled={cancelLoading || hasScheduledCancellation}
							className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
						>
							{cancelLoading
								? "Cancelling..."
								: hasScheduledCancellation
									? "Cancellation Scheduled"
									: "Cancel Subscription"}
						</button>
					) : (
						<p className="flex items-center text-sm text-gray-500">No active subscription to cancel</p>
					)}
				</div>
			</div>

			<div className="grid gap-4 md:grid-cols-3">
				{orderedPlans.map((plan) => {
					const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
					const isCurrent = plan.name === currentPlanName;
					const checkoutAvailable = hasProviderPlanForCycle(plan, billingCycle);

					return (
						<div
							key={plan.id}
							className={`rounded-xl border bg-white p-5 ${isCurrent ? "border-green-500" : "border-gray-200"}`}
						>
							<div className="mb-3 flex items-center justify-between">
								<h2 className="text-lg font-semibold capitalize">{plan.name}</h2>
								{isCurrent ? (
									<span className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-800">Current</span>
								) : null}
							</div>
							<p className="text-sm text-gray-600">{plan.description}</p>
							<p className="mt-4 text-2xl font-bold text-gray-900">
								{formatCurrency(price)}
								<span className="ml-1 text-xs font-medium text-gray-600">
									/{billingCycle === "monthly" ? "mo" : "yr"}
								</span>
							</p>
							<button
								type="button"
								onClick={() => void handleChoosePlan(plan)}
								disabled={isCurrent || actionPlanId === plan.id || !checkoutAvailable}
								className="mt-5 w-full rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-400"
							>
								{isCurrent
									? "Current Plan"
									: !checkoutAvailable
										? "Unavailable"
										: actionPlanId === plan.id
											? "Processing..."
											: "Choose Plan"}
							</button>
						</div>
					);
				})}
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
