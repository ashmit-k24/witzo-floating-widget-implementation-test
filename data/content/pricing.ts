export type PricingPlanId = "free" | "basic" | "enterprise";

export type MarketingPricingPlan = {
	id: PricingPlanId;
	title: string;
	homeSummary: string;
	detailSummary: string;
	homeHighlights: string[];
	detailHighlights: string[];
	homeCtaHref: string;
	includedLabel: string;
	isPopular?: boolean;
};

export const MARKETING_PRICING_PLANS: MarketingPricingPlan[] = [
	{
		id: "free",
		title: "Free",
		homeSummary: "Train with up to 15 website pages & 4 documents",
		detailSummary: "Best for testing Witzo",
		homeHighlights: [
			"100 AI conversations",
			"View last 3 chats & leads",
			"Basic chat summaries",
			"Witzo branding included",
			"Simple embed & go live",
		],
		detailHighlights: [
			"Up to 15 website pages for AI training",
			"Upload up to 4 documents",
			"100 total AI-powered conversations",
			"Access last 3 chat sessions",
			"View last 3 captured leads",
			"Basic conversation summaries",
			"Standard widget customization",
			"Witzo branding included",
			"Email support",
		],
		homeCtaHref: "/pricing",
		includedLabel: "Highlights",
	},
	{
		id: "basic",
		title: "Basic",
		homeSummary: "Train with 30 website pages & 10 documents",
		detailSummary: "Best for small & growing businesses",
		homeHighlights: [
			"1,000 AI conversations per month",
			"View last 10 chats & leads",
			"Lead capture form after limit",
			"Chat rating system (thumbs up / thumbs down)",
			"Auto follow-up email to leads",
			"Witzo branding included",
		],
		detailHighlights: [
			"Up to 30 website pages for AI training",
			"Upload up to 10 documents",
			"1,000 AI-powered conversations per month",
			"Monthly reset of conversation limit",
			"Access last 10 chat sessions",
			"View last 10 captured leads",
			"Smart fallback lead form when limit is reached",
			"Visitor chat rating system (thumbs up / thumbs down)",
			"Auto follow-up email to captured leads",
			"Standard widget customization",
			"Witzo branding included",
			"Priority email support",
		],
		homeCtaHref: "/pricing",
		includedLabel: "Everything in Free +",
		isPopular: true,
	},
	{
		id: "enterprise",
		title: "Enterprise",
		homeSummary: "Unlimited training sources",
		detailSummary: "Built for scaling businesses",
		homeHighlights: [
			"Custom conversation limits",
			"Advanced analytics & exports",
			"CRM & webhook integrations",
			"White-label option",
			"Priority support",
			"Dedicated onboarding",
		],
		detailHighlights: [
			"Unlimited website pages for training",
			"Unlimited document uploads",
			"Custom conversation limits",
			"Full chat history access",
			"Unlimited lead storage",
			"Advanced analytics & reporting",
			"CRM integration & webhooks",
			"Multi-language support",
			"Custom AI behavior & tone control",
			"White-label (remove Witzo branding)",
			"API access (optional)",
			"Dedicated onboarding & priority support",
		],
		homeCtaHref: "/contact-us",
		includedLabel: "Everything in Basic +",
	},
];

export const PRICING_COMPARISON_ROWS = [
	{ feature: "Website Pages", free: "15", basic: "30", enterprise: "Unlimited" },
	{ feature: "Documents", free: "4", basic: "10", enterprise: "Unlimited" },
	{ feature: "AI Conversations", free: "100 total", basic: "1,000 / month", enterprise: "Custom" },
	{ feature: "Chat History", free: "Last 3", basic: "Last 10", enterprise: "Full Access" },
	{ feature: "Lead Storage", free: "3", basic: "10", enterprise: "Unlimited" },
	{ feature: "Fallback Lead Form", free: "No", basic: "Yes", enterprise: "Yes" },
	{ feature: "Chat Rating", free: "No", basic: "Yes", enterprise: "Yes" },
	{ feature: "Auto Follow-up Email", free: "No", basic: "Yes", enterprise: "Yes" },
	{ feature: "CRM Integration", free: "No", basic: "No", enterprise: "Yes" },
	{ feature: "White Label", free: "No", basic: "No", enterprise: "Yes" },
	{ feature: "Support", free: "Email", basic: "Priority Email", enterprise: "Dedicated" },
] as const;
