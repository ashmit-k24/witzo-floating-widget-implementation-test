"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/providers/AuthProvider";
import {
	cancelUserSubscription,
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

const formatCurrency = (amountInPaise: number): string => `₹${(amountInPaise / 100).toLocaleString("en-IN")}`;

const formatDate = (value: string | null): string => (value ? new Date(value).toLocaleDateString() : "-");

export default function SubscriptionDashboardPage() {
	const { user } = useAuth();
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [current, setCurrent] = useState<CurrentSubscriptionData | null>(null);
	const [loading, setLoading] = useState(true);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [cancelLoading, setCancelLoading] = useState(false);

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

	const handleChoosePlan = async (plan: BillingPlan) => {
		if (!user) {
			toast.error("Please log in to manage subscription.");
			return;
		}
		if (plan.name === "free") {
			toast.info("Free plan does not require checkout.");
			return;
		}
		try {
			setActionPlanId(plan.id);
			await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				user,
				cancelCurrent: true,
			});
			toast.success("Subscription updated successfully.");
			await loadData();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to update subscription.");
		} finally {
			setActionPlanId(null);
		}
	};

	const handleCancel = async () => {
		try {
			setCancelLoading(true);
			await cancelUserSubscription(true);
			toast.success("Subscription will be cancelled at cycle end.");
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
				{loading ? (
					<p className="mt-2 text-sm text-gray-600">Loading...</p>
				) : (
					<div className="mt-3 grid gap-2 text-sm text-gray-700 md:grid-cols-2">
						<p>
							<span className="font-medium">Current Plan:</span> {currentPlanName}
						</p>
						<p>
							<span className="font-medium">Billing Cycle:</span> {current?.subscription?.billingCycle ?? "-"}
						</p>
						<p>
							<span className="font-medium">Subscription Status:</span> {current?.subscription?.status ?? "free"}
						</p>
						<p>
							<span className="font-medium">Next Billing Date:</span>{" "}
							{formatDate(current?.subscription?.nextBillingDate ?? null)}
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
					<button
						type="button"
						onClick={() => void handleCancel()}
						disabled={cancelLoading || !current?.subscription}
						className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 disabled:cursor-not-allowed disabled:opacity-60"
					>
						{cancelLoading ? "Cancelling..." : "Cancel Subscription"}
					</button>
				</div>
			</div>

			<div className="grid gap-4 md:grid-cols-3">
				{orderedPlans.map((plan) => {
					const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
					const isCurrent = plan.name === currentPlanName;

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
								disabled={isCurrent || actionPlanId === plan.id}
								className="mt-5 w-full rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-400"
							>
								{isCurrent ? "Current Plan" : actionPlanId === plan.id ? "Processing..." : "Choose Plan"}
							</button>
						</div>
					);
				})}
			</div>
		</div>
	);
}
