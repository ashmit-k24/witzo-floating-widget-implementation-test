"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import PaymentStatusModal from "@/components/Molecules/Payments/PaymentStatusModal";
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

const toFeatureList = (features: unknown): string[] => {
	if (Array.isArray(features)) {
		return features.map((item) => String(item)).filter(Boolean);
	}
	return [];
};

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

export default function PricingPage() {
	const { user } = useAuth();
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscriptionData | null>(null);
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [loading, setLoading] = useState(true);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [paymentUi, setPaymentUi] = useState<PaymentUiState>(INITIAL_PAYMENT_UI_STATE);
	const [latestPaymentStatus, setLatestPaymentStatus] = useState<LatestPaymentStatus | null>(null);

	useEffect(() => {
		const load = async () => {
			try {
				const fetchedPlans = await fetchBillingPlans();
				setPlans(fetchedPlans);
				if (user) {
					const current = await fetchCurrentSubscription();
					setCurrentSubscription(current);
				}
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Failed to load pricing.");
			} finally {
				setLoading(false);
			}
		};
		void load();
	}, [user]);

	const sortedPlans = useMemo(() => {
		const order: Record<string, number> = {
			free: 1,
			basic: 2,
			enterprise: 3,
		};
		return [...plans].sort((a, b) => (order[a.name] ?? 99) - (order[b.name] ?? 99));
	}, [plans]);

	const currentPlanName = currentSubscription?.currentPlan?.name ?? user?.plan_type ?? "free";

	const onSelectPlan = async (plan: BillingPlan) => {
		if (plan.name === "free") {
			toast.info("Free plan does not require checkout.");
			return;
		}
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.error(`The ${plan.name} plan is not available for ${billingCycle} billing yet.`);
			return;
		}
		if (!user) {
			toast.error("Please log in to subscribe.");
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

	return (
		<div className="mx-auto max-w-6xl px-4 py-12">
			<div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
				<div>
					<h1 className="text-3xl font-bold text-gray-900">Pricing</h1>
					<p className="text-sm text-gray-600">Choose your plan and billing cycle.</p>
					{latestPaymentStatus ? (
						<p className={`mt-2 text-xs font-medium ${STATUS_TEXT_CLASSES[latestPaymentStatus.status]}`}>
							Latest payment: {STATUS_TITLES[latestPaymentStatus.status]} (
							{new Date(latestPaymentStatus.updatedAt).toLocaleTimeString()})
						</p>
					) : null}
				</div>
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
			</div>

			{loading ? (
				<p className="text-sm text-gray-600">Loading plans...</p>
			) : (
				<div className="grid gap-4 md:grid-cols-3">
					{sortedPlans.map((plan) => {
						const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
						const isCurrent = currentPlanName === plan.name;
						const checkoutAvailable = hasProviderPlanForCycle(plan, billingCycle);

						return (
							<div
								key={plan.id}
								className={`rounded-xl border bg-white p-5 ${isCurrent ? "border-green-500" : "border-gray-200"}`}
							>
								<div className="mb-3 flex items-center justify-between">
									<h2 className="text-xl font-semibold capitalize">{plan.name}</h2>
									{isCurrent ? (
										<span className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-800">Current</span>
									) : null}
								</div>
								<p className="text-sm text-gray-600">{plan.description}</p>
								<p className="mt-4 text-3xl font-bold text-gray-900">
									{formatCurrency(price)}
									<span className="ml-1 text-sm font-medium text-gray-600">
										/{billingCycle === "monthly" ? "mo" : "yr"}
									</span>
								</p>

								<ul className="mt-4 space-y-2 text-sm text-gray-700">
									{toFeatureList(plan.features).map((feature) => (
										<li key={feature} className="flex items-start gap-2">
											<span className="mt-1 h-1.5 w-1.5 rounded-full bg-gray-700" />
											<span>{feature}</span>
										</li>
									))}
								</ul>

								<button
									type="button"
									onClick={() => void onSelectPlan(plan)}
									disabled={actionPlanId === plan.id || isCurrent || !checkoutAvailable}
									className="mt-6 w-full rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-400"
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
			)}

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
