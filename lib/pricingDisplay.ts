import { BillingCycle } from "@/types/subscription";

const HARD_CODED_USD_PRICES: Record<string, Record<BillingCycle, number>> = {
	basic: {
		monthly: 30,
		yearly: 288,
	},
	standard: {
		monthly: 60,
		yearly: 576,
	},
};

export const getHardcodedPlanPrice = (
	planName: string | null | undefined,
	billingCycle: BillingCycle,
	fallbackAmount: number | null,
): number | null => {
	if (!planName) {
		return fallbackAmount;
	}

	const normalizedPlanName = planName.trim().toLowerCase();
	const hardcodedPlan = HARD_CODED_USD_PRICES[normalizedPlanName];

	if (!hardcodedPlan) {
		return fallbackAmount;
	}

	return hardcodedPlan[billingCycle];
};
