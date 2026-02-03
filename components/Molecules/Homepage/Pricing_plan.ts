export const PRICING_PLANS = [
	{
		id: "free",
		title: "Free",
		price: "$0",
		duration: "Per month",
		cta: "Get Started",
		features: [
			"Limited access to models",
			"50 message credits/month",
			"400 KB per AI agent",
			"Embed on unlimited websites",
		],
	},
	{
		id: "standard",
		title: "Standard",
		price: "$7",
		duration: "Per user/month, billed yearly",
		cta: "Get Started",
		features: [
			"Limited access to models",
			"50 message credits/month",
			"400 KB per AI agent",
			"Embed on unlimited websites",
		],
	},
	{
		id: "business",
		title: "Business",
		price: "$12",
		duration: "Per user/month, billed yearly",
		cta: "Get Started",
		features: [
			"10,000 message credits/month",
			"10 AI Actions per AI agent",
			"40 MB per AI agent",
			"Auto retrain agents",
		],
	},
	{
		id: "enterprise",
		title: "Let's Talk",
		price: "Custom",
		duration: "Contact sales",
		cta: "Contact Sales",
		features: [
			"Limited access to models",
			"50 message credits/month",
			"400 KB per AI agent",
			"Embed on unlimited websites",
		],
	},
];

export type PricingPlan = {
	id: string;
	title: string;
	price: string;
	duration: string;
	cta: string;
	features: string[];
};

export type PricingCardProps = {
	plan: PricingPlan;
};
