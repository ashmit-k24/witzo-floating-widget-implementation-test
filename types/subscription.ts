export type BillingCycle = "monthly" | "yearly";

export type BillingPlan = {
	id: number;
	name: "free" | "basic" | "standard" | "enterprise";
	description: string | null;
	monthlyPrice: number;
	yearlyPrice: number;
	paddleMonthlyPriceId: string | null;
	paddleYearlyPriceId: string | null;
	features: unknown;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
};

export type SubscriptionSummary = {
	id: string;
	planId: number;
	planName: string;
	planDescription: string | null;
	billingCycle: BillingCycle;
	paddleSubscriptionId: string | null;
	paddleCustomerId: string | null;
	status: string;
	startDate: string | null;
	endDate: string | null;
	nextBillingDate: string | null;
	autoRenew: boolean;
	cancelAtCycleEnd: boolean;
	createdAt: string;
	updatedAt: string;
};

export type CurrentSubscriptionData = {
	currentPlan: BillingPlan | null;
	subscription: SubscriptionSummary | null;
};
