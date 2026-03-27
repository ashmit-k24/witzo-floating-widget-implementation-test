"use client";

import { formatPricingFeatureLabel, MARKETING_PRICING_PLANS } from "@/data/content/pricing";
import { getHardcodedPlanPrice } from "@/lib/pricingDisplay";
import {
	canSelectBillingCycle,
	getBillingCycleTransitionMessage,
	hasActivePaidSubscription as hasActivePaidSubscriptionForCurrent,
	isBillingCycleLockedToYearly,
} from "@/lib/subscriptionTransitions";
import { useAuth } from "@/providers/AuthProvider";
import {
	cancelUserSubscription,
	fetchBillingPlans,
	fetchCurrentSubscription,
	startSubscriptionCheckout,
	upgradeSubscription,
} from "@/providers/subscription";
import { BillingCycle, BillingPlan, CurrentSubscriptionData, UpgradeInfo } from "@/types/subscription";
import {
	ArrowRight,
	Calendar,
	Check,
	CheckCircle2,
	ChevronDown,
	ChevronUp,
	Clock,
	CreditCard,
	FileText,
	Loader2,
	ShieldCheck,
	X,
	XCircle,
	Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const PLAN_ORDER: Record<string, number> = { free: 1, basic: 2, standard: 3, enterprise: 4 };
const PLAN_RANK: Record<string, number> = { free: 0, basic: 1, standard: 2, enterprise: 3 };

const formatCurrency = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

const formatDate = (value: string | null): string =>
	value ? new Date(value).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "-";

const hasProviderPlanForCycle = (plan: BillingPlan, billingCycle: BillingCycle): boolean => {
	const priceId = billingCycle === "monthly" ? plan.paddleMonthlyPriceId : plan.paddleYearlyPriceId;
	return typeof priceId === "string" && priceId.trim().length > 0;
};

const getPlanFeatures = (features: unknown): string[] => {
	if (Array.isArray(features)) return features.map(String);
	if (features && typeof features === "object") {
		const obj = features as Record<string, unknown>;
		const list = Array.isArray(obj.items) ? obj.items : Array.isArray(obj.features) ? obj.features : [];
		return list.map(String);
	}
	return [];
};

// ── Upgrade Confirmation Modal ──────────────────────────────────────────────

function UpgradeConfirmModal({
	info,
	loading,
	onConfirm,
	onCancel,
}: {
	info: UpgradeInfo;
	loading: boolean;
	onConfirm: () => void;
	onCancel: () => void;
}) {
	const targetPrice =
		info.targetBillingCycle === "monthly" ? info.targetPlan.monthlyPrice : info.targetPlan.yearlyPrice;
	const displayPrice = getHardcodedPlanPrice(info.targetPlan.name, info.targetBillingCycle, targetPrice) ?? targetPrice;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
			<div className="relative w-full max-w-md bg-[#100b1e] border border-[#1e1035] rounded-2xl p-6 shadow-2xl">
				<button onClick={onCancel} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors">
					<X size={18} />
				</button>

				<h2 className="text-xl font-semibold text-white mb-1">
					{info.isUpgrade ? "Confirm Upgrade" : "Confirm Plan Change"}
				</h2>
				<p className="text-white/50 text-sm mb-6">
					{info.isUpgrade
						? "You will be charged a prorated amount immediately."
						: "Your plan will change at the start of your next billing period."}
				</p>

				{/* Plan change visual */}
				<div className="flex items-center gap-3 mb-6">
					<div className="flex-1 rounded-xl bg-midnightBlue border border-[#1e1035] p-3 text-center">
						<p className="text-xs text-white/40 uppercase tracking-wide mb-1">Current</p>
						<p className="text-white font-semibold capitalize">{info.currentPlanName}</p>
						<p className="text-white/50 text-xs capitalize">{info.currentBillingCycle}</p>
					</div>
					<ArrowRight className="text-purple-400 shrink-0" size={20} />
					<div
						className="flex-1 rounded-xl p-3 text-center"
						style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1)" }}
					>
						<p className="text-xs text-white/70 uppercase tracking-wide mb-1">New</p>
						<p className="text-white font-semibold capitalize">{info.targetPlan.name}</p>
						<p className="text-white/70 text-xs capitalize">{info.targetBillingCycle}</p>
					</div>
				</div>

				{/* Pricing */}
				<div className="rounded-xl bg-midnightBlue border border-[#1e1035] p-4 mb-6 space-y-2 text-sm">
					<div className="flex justify-between">
						<span className="text-white/60">New plan price</span>
						<span className="text-white font-semibold">
							{formatCurrency(displayPrice)}/{info.targetBillingCycle === "monthly" ? "mo" : "yr"}
						</span>
					</div>
					<div className="flex justify-between">
						<span className="text-white/60">Effective</span>
						<span className="text-white font-medium">
							{info.isUpgrade
								? "Immediately"
								: info.effectiveDate
									? formatDate(info.effectiveDate)
									: "Next billing date"}
						</span>
					</div>
					{info.isUpgrade && (
						<p className="text-white/40 text-xs pt-1 border-t border-[#1e1035]">
							Paddle will calculate the prorated charge for the remaining days in your current billing cycle.
						</p>
					)}
				</div>

				<div className="flex gap-3">
					<button
						onClick={onCancel}
						disabled={loading}
						className="flex-1 py-2.5 rounded-lg border border-[#1e1035] text-white/70 hover:text-white text-sm font-medium transition-colors disabled:opacity-50"
					>
						Cancel
					</button>
					<button
						onClick={onConfirm}
						disabled={loading}
						className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 transition-opacity"
						style={{ background: "linear-gradient(135deg,#471791,#7908fb,#bd23a1,#fe4d3a)" }}
					>
						{loading ? (
							<>
								<Loader2 size={14} className="animate-spin" /> Processing…
							</>
						) : info.isUpgrade ? (
							"Confirm Upgrade"
						) : (
							"Confirm Change"
						)}
					</button>
				</div>
			</div>
		</div>
	);
}

// ── Plan Features Component ──────────────────────────────────────────────────

function PlanFeatures({ features, limit = 8 }: { features: string[]; limit?: number }) {
	const [isExpanded, setIsExpanded] = useState(false);
	const shouldTruncate = features.length > limit;
	const visibleFeatures = isExpanded ? features : features.slice(0, limit);

	return (
		<div className="space-y-3 mb-8">
			{visibleFeatures.map((feature, idx) => (
				<div key={idx} className="flex items-start gap-3">
					<div className="flex items-center justify-center">
						<Check strokeWidth={1.5} size={18} className="text-[#039c50] shrink-0 mt-[2px]" />
					</div>
					<span
						className="text-sm text-black/80 dark:text-white/70"
						dangerouslySetInnerHTML={{ __html: formatPricingFeatureLabel(feature) }}
					/>
				</div>
			))}
			{shouldTruncate && (
				<button
					onClick={() => setIsExpanded(!isExpanded)}
					className="text-xs font-semibold text-[#8280FF] cursor-pointer hover:underline flex items-center gap-1 transition-all"
				>
					{isExpanded ? (
						<>
							Show less <ChevronUp size={14} />
						</>
					) : (
						<>
							Show more ({features.length - limit} more) <ChevronDown size={14} />
						</>
					)}
				</button>
			)}
		</div>
	);
}

// ── Main Page ───────────────────────────────────────────────────────────────

export default function SubscriptionDashboardPage() {
	const { user } = useAuth();
	const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
	const [plans, setPlans] = useState<BillingPlan[]>([]);
	const [current, setCurrent] = useState<CurrentSubscriptionData | null>(null);
	const [loading, setLoading] = useState(true);
	const [actionPlanId, setActionPlanId] = useState<number | null>(null);
	const [cancelLoading, setCancelLoading] = useState(false);
	const [upgradeInfo, setUpgradeInfo] = useState<UpgradeInfo | null>(null);
	const [upgradeLoading, setUpgradeLoading] = useState(false);
	const [expandedPlans, setExpandedPlans] = useState<Record<number, boolean>>({});

	const loadData = async () => {
		try {
			setLoading(true);
			const [fetchedPlans, currentSub] = await Promise.all([fetchBillingPlans(), fetchCurrentSubscription()]);
			setPlans(fetchedPlans);
			setCurrent(currentSub);
			if (currentSub.subscription) setBillingCycle(currentSub.subscription.billingCycle);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to load subscription data.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (user) void loadData();
	}, [user]);

	const currentPlanName = current?.currentPlan?.name ?? user?.plan_type ?? "free";
	const currentPlanRank = PLAN_ORDER[currentPlanName] ?? 1;
	const subscription = current?.subscription ?? null;
	const hasScheduledCancellation = Boolean(subscription?.cancelAtCycleEnd);
	const scheduledCancellationLabel =
		subscription?.cancelAtCycleEnd && subscription.nextBillingDate
			? `Cancelled — active until ${formatDate(subscription.nextBillingDate)}`
			: "Cancelled";
	const isYearlyLocked = isBillingCycleLockedToYearly(current);

	// User has an active Paddle-managed subscription
	const hasActivePaidSubscription = hasActivePaidSubscriptionForCurrent(current);

	useEffect(() => {
		if (isYearlyLocked && billingCycle !== "yearly") {
			setBillingCycle("yearly");
		}
	}, [billingCycle, isYearlyLocked]);

	// Merge marketing data with live plans, only showing tiers at/above current
	const visiblePlans = useMemo(() => {
		const plansByName = new Map(plans.map((p) => [p.name.toLowerCase(), p]));

		return MARKETING_PRICING_PLANS.filter((mp) => (PLAN_ORDER[mp.id] ?? 99) >= currentPlanRank).map((mp) => {
			const livePlan = plansByName.get(mp.id.toLowerCase());
			const billingDetails = billingCycle === "yearly" ? mp.annually : mp.monthly;
			return {
				...mp,
				livePlan,
				detailSummary: billingDetails.detailSummary,
				originalPrice: billingDetails.originalPrice,
				discountBadge: billingDetails.discount,
			};
		});
	}, [plans, currentPlanRank, billingCycle]);

	const toggleExpandPlan = (planId: number) => {
		setExpandedPlans((prev) => ({ ...prev, [planId]: !prev[planId] }));
	};

	const handleChoosePlan = async (plan: BillingPlan) => {
		if (!user) {
			toast.error("Please log in to manage subscription.");
			return;
		}
		if (plan.name === "free") {
			toast.info("Free plan does not require checkout.");
			return;
		}
		if (plan.name === "enterprise") {
			toast.info("Contact sales for enterprise pricing.");
			return;
		}
		if (!hasProviderPlanForCycle(plan, billingCycle)) {
			toast.error(`The ${plan.name} plan is not available for ${billingCycle} billing yet.`);
			return;
		}

		// If user already has an active paid Paddle subscription → upgrade flow
		if (hasActivePaidSubscription) {
			const currentRank = PLAN_RANK[currentPlanName] ?? 0;
			const targetRank = PLAN_RANK[plan.name] ?? 0;
			const isUpgrade =
				targetRank > currentRank ||
				(targetRank === currentRank && billingCycle === "yearly" && subscription?.billingCycle === "monthly");

			setUpgradeInfo({
				currentPlanName,
				currentBillingCycle: subscription?.billingCycle ?? "monthly",
				targetPlan: plan,
				targetBillingCycle: billingCycle,
				isUpgrade,
				effectiveDate: subscription?.nextBillingDate ?? null,
			});
			return;
		}

		// No active paid subscription → standard checkout
		try {
			setActionPlanId(plan.id);
			await startSubscriptionCheckout({
				planId: plan.id,
				billingCycle,
				planName: plan.name,
				onLoading: () => setActionPlanId(plan.id),
				onCancel: () => setActionPlanId(null),
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to start checkout.");
			setActionPlanId(null);
		}
	};

	const handleConfirmUpgrade = async () => {
		if (!upgradeInfo) return;
		setUpgradeLoading(true);
		try {
			const updated = await upgradeSubscription({
				planId: upgradeInfo.targetPlan.id,
				billingCycle: upgradeInfo.targetBillingCycle,
			});
			setCurrent(updated);
			setUpgradeInfo(null);
			toast.success(
				upgradeInfo.isUpgrade
					? `Successfully upgraded to ${upgradeInfo.targetPlan.name}!`
					: `Plan change scheduled — ${upgradeInfo.targetPlan.name} activates at next billing.`,
			);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Failed to update subscription.");
		} finally {
			setUpgradeLoading(false);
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
				<p className="text-gray-600 dark:text-white/60">Please login to view subscription details.</p>
			</div>
		);
	}

	return (
		<>
			{upgradeInfo && (
				<UpgradeConfirmModal
					info={upgradeInfo}
					loading={upgradeLoading}
					onConfirm={() => void handleConfirmUpgrade()}
					onCancel={() => setUpgradeInfo(null)}
				/>
			)}

			<div className="OverflowPanel px-2">
				<div className="mx-auto bg-white dark:bg-[#0A0A0A] px-5 dark:border-[#2A2A2A] pb-10 rounded-[5px]">
					<div className="pt-7.5">
						{/* Header */}
						<div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-10">
							<div>
								<h1 className="text-[24px]! lg:text-[36px]! font-normal! dark:text-white text-[#202224]">
									Subscription Management
								</h1>
								<p className="dark:text-white/60 text-base mb-0! mt-1">
									Manage your billing, plans, and track your subscription status
								</p>
							</div>
							<Link
								href="/dashboard/invoices"
								className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-[#2A2A2A] text-sm text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors"
							>
								<FileText size={14} />
								View Invoices
							</Link>
						</div>

						<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
							{/* Active Subscription Card */}
							<div className="lg:col-span-2 rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
								<div className="flex items-center justify-between mb-6">
									<div className="flex items-center gap-3">
										<div className="rounded-xl p-2 bg-[#8280FF]/11">
											<ShieldCheck strokeWidth={1} className="h-6 w-6 text-[#8280FF]" />
										</div>
										<h2 className="text-[20px] dark:text-white">Active Subscription</h2>
									</div>
									{!loading && subscription && !hasScheduledCancellation && (
										<button
											onClick={() => void handleCancel()}
											disabled={cancelLoading}
											className="text-sm font-medium text-rose-500 hover:text-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
										>
											{cancelLoading ? "Processing..." : "Cancel Plan"}
										</button>
									)}
									{!loading && subscription && hasScheduledCancellation && (
										<span className="text-xs font-medium text-amber-500 border border-amber-500/30 rounded-full px-3 py-1">
											{scheduledCancellationLabel}
										</span>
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
												<p className="text-lg dark:text-white capitalize">{subscription?.billingCycle ?? "—"}</p>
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
												<p className="text-sm dark:text-white/60 mb-1">Status</p>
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
											{/* {subscription?.paddleSubscriptionId && (
												<div>
													<p className="text-sm dark:text-white/60 mb-1">Subscription ID</p>
													<p
														className="text-sm font-mono dark:text-white/80 truncate max-w-50"
														title={subscription.paddleSubscriptionId}
													>
														{subscription.paddleSubscriptionId}
													</p>
												</div>
											)} */}
										</div>
									</div>
								)}
							</div>

							{/* Billing Info Card */}
							<div className="rounded-[5px] bg-[#F3F4F8] dark:bg-[#121212] p-6">
								<h3 className="text-[20px] dark:text-white mb-6">Billing Info</h3>
								<div className="space-y-6">
									<div className="flex items-start gap-3">
										<div className="rounded-xl p-2 bg-[#4AD991]/11">
											<CreditCard strokeWidth={1} className="h-5 w-5 text-[#4AD991]" />
										</div>
										<div>
											<p className="text-sm font-medium dark:text-white">Payment Method</p>
											<p className="text-xs dark:text-white/60">Paddle Secure Billing</p>
										</div>
									</div>

									<div className="flex items-start gap-3">
										<div className="rounded-xl p-2 bg-[#3F90FF]/11">
											<Calendar strokeWidth={1} className="h-5 w-5 text-[#3F90FF]" />
										</div>
										<div>
											<p className="text-sm font-medium dark:text-white mb-2">Billing Cycle</p>
											<div className="inline-flex bg-white dark:bg-[#1A1A1A] p-1 rounded-md border dark:border-[#2A2A2A]">
												<button
													onClick={() => canSelectBillingCycle(current, "monthly") && setBillingCycle("monthly")}
													disabled={!canSelectBillingCycle(current, "monthly")}
													className={`px-3 py-1 text-xs rounded transition-all ${
														billingCycle === "monthly"
															? "bg-black text-white dark:bg-white dark:text-black font-bold"
															: "text-gray-500 dark:text-white/40"
													} ${!canSelectBillingCycle(current, "monthly") ? "cursor-not-allowed opacity-40" : ""}`}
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
											{isYearlyLocked && (
												<p className="mt-2 text-xs text-amber-700 dark:text-amber-400">
													{getBillingCycleTransitionMessage(current)}
												</p>
											)}
										</div>
									</div>

									<div className="p-4 rounded-md border border-amber-200/50 bg-amber-50/20 dark:border-amber-500/20 dark:bg-amber-500/5 flex gap-3">
										<Clock className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
										<p className="mb-0! text-xs text-amber-700 dark:text-amber-500/80 leading-relaxed">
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
									<h2 className="text-[24px] dark:text-white">
										{currentPlanName === "enterprise"
											? "Your Plan"
											: hasActivePaidSubscription
												? "Change Your Plan"
												: "Upgrade Your Plan"}
									</h2>
								</div>
								<div className="inline-flex bg-white dark:bg-[#1A1A1A] p-1 rounded-md border dark:border-[#2A2A2A]">
									<button
										onClick={() => canSelectBillingCycle(current, "monthly") && setBillingCycle("monthly")}
										disabled={!canSelectBillingCycle(current, "monthly")}
										className={`px-3 py-1 text-xs rounded transition-all ${
											billingCycle === "monthly"
												? "bg-black text-white dark:bg-white dark:text-black font-bold"
												: "text-gray-500 dark:text-white/40"
										} ${!canSelectBillingCycle(current, "monthly") ? "cursor-not-allowed opacity-40" : ""}`}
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

							{loading ? (
								<div className="flex items-center justify-center py-16">
									<Loader2 className="h-8 w-8 animate-spin text-[#8280FF]" />
								</div>
							) : (
								<div className="space-y-3">
									{isYearlyLocked && (
										<div className="rounded-[5px] border border-amber-200/70 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/5 dark:text-amber-300">
											{getBillingCycleTransitionMessage(current)} You can still upgrade to yearly plans like `Standard
											Yearly`.
										</div>
									)}
									<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
										{visiblePlans.map((plan) => {
											const livePlan = plan.livePlan;
											const isEnterprise = plan.id === "enterprise";

											// If no live plan found for this tier (except enterprise if handled differently)
											// we might still want to display it but disable checkout
											const rawPrice =
												livePlan && billingCycle === "monthly" ? livePlan.monthlyPrice : (livePlan?.yearlyPrice ?? 0);
											const price = getHardcodedPlanPrice(plan.id, billingCycle, rawPrice) ?? 0;

											const isCurrent =
												plan.id === currentPlanName && (subscription?.billingCycle === billingCycle || !subscription);

											const isActionLoading = livePlan ? actionPlanId === livePlan.id : false;

											// Button label logic
											let btnLabel: React.ReactNode;
											if (isCurrent) {
												btnLabel = (
													<>
														<CheckCircle2 size={16} /> Current Plan
													</>
												);
											} else if (isActionLoading) {
												btnLabel = (
													<>
														<Loader2 size={16} className="animate-spin" /> Opening checkout…
													</>
												);
											} else if (isEnterprise) {
												btnLabel = (
													<>
														Contact Sales <ArrowRight size={16} />
													</>
												);
											} else if (hasActivePaidSubscription) {
												const currentRank = PLAN_RANK[currentPlanName] ?? 0;
												const targetRank = PLAN_RANK[plan.id] ?? 0;
												const wouldBeUpgrade =
													targetRank > currentRank ||
													(targetRank === currentRank &&
														billingCycle === "yearly" &&
														subscription?.billingCycle === "monthly");
												btnLabel = wouldBeUpgrade ? (
													<>
														Upgrade <ArrowRight size={16} />
													</>
												) : (
													<>
														Switch Plan <ArrowRight size={16} />
													</>
												);
											} else {
												btnLabel = (
													<>
														Upgrade Now <ArrowRight size={16} />
													</>
												);
											}

											return (
												<div
													key={plan.id}
													className={`relative rounded-[5px] bg-white dark:bg-[#121212] border px-4 pt-6 pb-4 transition-all duration-300 hover:shadow-xl ${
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
														<div className="flex items-center justify-between mb-1">
															<h3 className="text-xl capitalize dark:text-white leading-none">{plan.title}</h3>
															{plan.isPopular && (
																<span className="text-[10px] font-bold uppercase tracking-wider bg-[#FDF2F8] px-2 py-0.5 rounded-full">
																	<span className="bg-clip-text font-extrabold text-transparent bg-[linear-gradient(90deg,#AD23B2_0%,#DE3B6C_100%)]">
																		Popular
																	</span>
																</span>
															)}
														</div>
														<p className="text-[14px] text-black/60 dark:text-white/40 font-normal mb-2">
															{plan.subTitle}
														</p>
														<p className="text-sm dark:text-white/60 min-h-[80px] mt-5 leading-relaxed">
															{plan.detailSummary}
														</p>
													</div>

													<div className="mb-8">
														<div className="flex items-baseline gap-1">
															{isEnterprise ? (
																<h3 className="text-[24px] font-bold bg-clip-text text-transparent bg-[linear-gradient(90deg,#AE23B0_0%,#DC3A6F_100%)]">
																	Custom
																</h3>
															) : (
																<>
																	<h3 className="text-[24px] xl:text-[28px] 2xl:text-[32px] font-normal dark:text-white">
																		{formatCurrency(price)}
																	</h3>
																	<span className="text-sm dark:text-white/40">
																		/{billingCycle === "monthly" ? "mo" : "yr"}
																	</span>
																</>
															)}
														</div>
													</div>

													<div className="mb-4">
														<h4 className="text-[12px] font-bold uppercase  dark:text-white mb-10 text-black mb-3">
															{plan.includedLabel}
														</h4>
														<PlanFeatures features={plan.detailHighlights} limit={8} />
													</div>

													<button
														onClick={() => {
															if (isEnterprise) {
																toast.info("Contact sales for enterprise pricing.");
																return;
															}
															if (livePlan) {
																void handleChoosePlan(livePlan);
															}
														}}
														disabled={isCurrent || isActionLoading || (!livePlan && !isEnterprise)}
														className={`w-full py-3 rounded-[5px] text-sm font-bold transition-all flex items-center justify-center gap-2 ${
															isCurrent
																? "bg-[#8280FF]/11 text-[#8280FF] cursor-default"
																: isEnterprise
																	? "bg-gray-100 dark:bg-[#1A1A1A] text-gray-700 dark:text-white/70 hover:opacity-90"
																	: "bg-black text-white dark:bg-white dark:text-black hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
														}`}
													>
														{btnLabel}
													</button>
												</div>
											);
										})}
									</div>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
