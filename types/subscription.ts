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

export type PaymentStatusData = {
	transactionId: string;
	transactionStatus: string;
	paymentStatus: "success" | "pending" | "failed";
	planName: string | null;
	billingCycle: BillingCycle | null;
	amount: number | null;
	currency: string | null;
	subscriptionStatus: string | null;
	nextBillingDate: string | null;
	invoiceUrl: string | null;
};

export type UpgradeInfo = {
	currentPlanName: string;
	currentBillingCycle: BillingCycle;
	targetPlan: BillingPlan;
	targetBillingCycle: BillingCycle;
	isUpgrade: boolean; // true = charge now (prorated), false = change at next billing
	effectiveDate: string | null; // null = immediate
};
