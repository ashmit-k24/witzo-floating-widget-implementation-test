export const PRICING_PLANS = [
	{
		id: "free",
		title: "Free",
		price: "$0",
		duration: "/month",
		description: "Perfect for beginners exploring Ai Agents",
		cta: "Get Started",
		features: [
			"Limited access to models",
			"50 messages credits / month",
			"400 KB per AI agent",
			"Embed on unlimited websites",
		],
	},
	{
		id: "basic",
		title: "Standard",
		price: "$12",
		duration: "/month",
		description: "Advanced tools for serious Users",
		cta: "Get Started",
		isPopular: true,
		features: [
			"Limited access to models",
			"50 message credits / month",
			"4,000 message credits/month",
			"Portfolio analytics dashboard",
			"8 enabled AI Actions per AI agent",
			"API access for automation",
			"Advance integrations",
		],
	},
	{
		id: "enterprise",
		title: "Enterprise",
		price: "Let's Talk",
		duration: "",
		description: "Built for institutions and high-volume Users",
		cta: "Contact Sales",
		features: [
			"15,000 message credits/month",
			"12 enabled AI Actions per AI agent",
			"15 Members",
			"White-label solutions",
			"Custom API limits",
			"Multi-user team accounts",
			"Advance analytics",
		],
	},
];

export type PricingPlan = {
	id: string;
	title: string;
	price: string;
	duration: string;
	description?: string;
	cta: string;
	isPopular?: boolean;
	features: string[];
};

export type PricingCardProps = {
	plan: PricingPlan;
};
