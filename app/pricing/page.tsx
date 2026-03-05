"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/providers/AuthProvider";
import { fetchBillingPlans, fetchCurrentSubscription, startSubscriptionCheckout } from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData } from "@/types/subscription";

const formatCurrency = (amountInPaise: number): string => `₹${(amountInPaise / 100).toLocaleString("en-IN")}`;

const toFeatureList = (features: unknown): string[] => {
	if (Array.isArray(features)) {
		return features.map((item) => String(item)).filter(Boolean);
	}
	return [];
};

export default function PricingPage() {
	const { user } = useAuth();
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscriptionData | null>(null);
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [loading, setLoading] = useState(true);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);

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
		if (!user) {
			toast.error("Please log in to subscribe.");
			return;
		}

		try {
			setActionPlanId(plan.id);
			const verified = await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				user,
				cancelCurrent: true,
			});

			toast.success(`Subscription activated: ${verified.subscription.planName}`);

			const refreshed = await fetchCurrentSubscription();
			setCurrentSubscription(refreshed);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to complete checkout.");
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
									disabled={actionPlanId === plan.id || isCurrent}
									className="mt-6 w-full rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-400"
								>
									{isCurrent ? "Current Plan" : actionPlanId === plan.id ? "Processing..." : "Choose Plan"}
								</button>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
}
