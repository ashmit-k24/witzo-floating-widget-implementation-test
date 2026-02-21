export const PRICING_PLANS = [
	{
		id: "free",
		title: "Free",
		price: "$0",
		duration: "For starters",
		cta: "Get Started",
		features: [
			"Website pages: 15",
			"Documents: 4",
			"AI conversations: 100 total",
			"Chat history: Last 3 sessions",
			"Lead storage: 3",
			"Support: Email",
		],
	},
	{
		id: "basic",
		title: "Basic",
		price: "$12",
		duration: "Per month",
		cta: "Upgrade",
		features: [
			"Website pages: 30",
			"Documents: 10",
			"AI conversations: 1,000/month",
			"Chat history: Last 10 sessions",
			"Lead storage: 10",
			"Fallback lead form",
			"Chat rating",
			"Auto follow-up email",
			"Support: Priority Email",
		],
	},
	{
		id: "enterprise",
		title: "Enterprise",
		price: "Custom",
		duration: "Contact sales",
		cta: "Contact Sales",
		features: [
			"Website pages: Unlimited",
			"Documents: Unlimited",
			"AI conversations: Custom",
			"Chat history: Full access",
			"Lead storage: Unlimited",
			"Fallback lead form",
			"Chat rating",
			"Auto follow-up email",
			"CRM integration",
			"White label",
			"Support: Dedicated",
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
