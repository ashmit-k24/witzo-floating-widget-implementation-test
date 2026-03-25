import { BillingCycle, CurrentSubscriptionData } from "@/types/subscription";

export function hasActivePaidSubscription(current: CurrentSubscriptionData | null): boolean {
	const subscription = current?.subscription;
	return Boolean(
		subscription &&
		(subscription.status === "active" || subscription.status === "trialing") &&
		current?.currentPlan?.name !== "free" &&
		subscription.paddleSubscriptionId,
	);
}

export function isBillingCycleLockedToYearly(current: CurrentSubscriptionData | null): boolean {
	return Boolean(hasActivePaidSubscription(current) && current?.subscription?.billingCycle === "yearly");
}

export function canSelectBillingCycle(current: CurrentSubscriptionData | null, targetCycle: BillingCycle): boolean {
	if (targetCycle === "yearly") return true;
	return !isBillingCycleLockedToYearly(current);
}

export function getBillingCycleTransitionMessage(current: CurrentSubscriptionData | null): string {
	if (isBillingCycleLockedToYearly(current)) {
		return "Your current yearly subscription can only move to yearly plans.";
	}
	return "Monthly plans can move to monthly or yearly options.";
}
