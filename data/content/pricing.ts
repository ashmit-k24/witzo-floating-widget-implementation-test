export type PricingPlanId = "free" | "basic" | "standard" | "enterprise";

export type BillingCycleDetails = {
	homeSummary: string;
	detailSummary: string;
	originalPrice?: string;
	discount?: string;
};

export type MarketingPricingPlan = {
	id: PricingPlanId;
	title: string;
	subTitle: string;
	monthly: BillingCycleDetails;
	annually: BillingCycleDetails;
	homeHighlights: string[];
	detailHighlights: string[];
	homeCtaHref: string;
	includedLabel: string;
	isPopular?: boolean;
};

export const formatPricingFeatureLabel = (feature: string) =>
	feature.replace(/<span>/g, '<span class="pricing-coming-soon">');

export const MARKETING_PRICING_PLANS: MarketingPricingPlan[] = [
	{
		id: "free",
		title: "Starter",
		subTitle: "Anyone can try",
		monthly: {
			homeSummary: "Free",
			detailSummary: "Free",
		},
		annually: {
			homeSummary: "Free",
			detailSummary: "Free",
		},
		homeHighlights: ["4 documents", "100 AI conversations", "3 chat history and leads", "Basic widget customization"],
		detailHighlights: [
			"4 documents",
			"100 AI conversations / month",
			"5 chat history",
			"5 leads storage",
			"Basic widget customization",
			"1 team member",
			"1 website",
			"1 widget instance",
			"Witzo branding",
			"Email support",
		],
		homeCtaHref: "/pricing",
		includedLabel: "Features",
	},
	{
		id: "basic",
		title: "Basic",
		subTitle: "For solo entrepreneurs",
		monthly: {
			homeSummary: "Billed monthly",
			detailSummary: "Billed monthly",
			originalPrice: "$37",
			discount: "Save 20% off",
		},
		annually: {
			homeSummary: "$288 billed annually",
			detailSummary: "$288 billed annually",
			originalPrice: "$30",
			discount: "Save 20% off",
		},
		homeHighlights: [
			"1,000 AI conversations / month",
			"10 chat history",
			"10 leads storage",
			"Chat Limit Fallback Form (keep capturing leads even after chat credits are exhausted)",
			"Auto follow-up email",
		],
		detailHighlights: [
			"10 documents",
			"1,000 AI conversations / month",
			"50 chat history",
			"50 leads storage",
			"Standard widget customization",
			"2 team members",
			"1 website",
			"1 widget instance",
			"Witzo branding",
			"Priority email support (Skip the queue and get faster help when you need it.)",
			"Chat Limit Fallback Form (keep capturing leads even after chat credits are exhausted)",
			"Visitor chat rating",
			"Real-time lead notifications",
		],
		homeCtaHref: "/pricing",
		includedLabel: "Everything in Free +",
		isPopular: true,
	},
	{
		id: "standard",
		title: "Standard",
		subTitle: "For SME",
		monthly: {
			homeSummary: "Billed monthly",
			detailSummary: "Billed monthly",
			originalPrice: "$75",
			discount: "Save 20% off",
		},
		annually: {
			homeSummary: "$576 billed annually",
			detailSummary: "$576 billed annually",
			originalPrice: "$60",
			discount: "Save 20% off",
		},
		homeHighlights: [
			"5,000 AI conversations / month",
			"Full chat history",
			"Unlimited leads",
			"CRM integrations <span>(Coming soon)</span>",
			"Advanced analytics",
		],
		detailHighlights: [
			"50 documents",
			"5,000 AI conversations / month",
			"Full chat history",
			"Unlimited leads",
			"Advanced widget customization",
			"5 team members",
			"3 websites",
			"3 widget instances",
			"Witzo branding",
			"Priority Email support (Skip the queue and get faster help when you need it.)",
			"Chat Limit Fallback Form (keep capturing leads even after chat credits are exhausted)",
			"Visitor chat rating",
			"Real-time lead notifications",
			"CRM integrations <span>(Coming soon)</span>",
			"Advanced analytics",
			"Multi-language support",
			"Onboarding assistance",
		],
		homeCtaHref: "/pricing",
		includedLabel: "Everything in Basic +",
	},
	{
		id: "enterprise",
		title: "Enterprise",
		subTitle: "For large scale",
		monthly: {
			homeSummary: "",
			detailSummary: "",
		},
		annually: {
			homeSummary: "",
			detailSummary: "",
		},
		homeHighlights: [
			"Custom conversation limits",
			"Unlimited websites and documents",
			"Advanced CRM integrations <span>(Coming soon)</span>",
			"White-label",
			"API access",
		],
		detailHighlights: [
			"Unlimited documents",
			"Custom conversation limits",
			"Unlimited chat history",
			"Unlimited leads",
			"Advanced widget customization",
			"Unlimited team members",
			"Unlimited websites",
			"Unlimited widget instances",
			"White Labeling",
			"Dedicated support (Access a dedicated team for faster, more personalized assistance.)",
			"Chat Limit Fallback Form (keep capturing leads even after chat credits are exhausted)",
			"Visitor chat rating",
			"Real-time lead notifications",
			"Custom CRM integrations",
			"Advanced analytics",
			"API access",
			"Custom AI behavior",
			"Multi-language support",
			"Dedicated onboarding",
		],
		homeCtaHref: "/contact-us",
		includedLabel: "Everything in Standard +",
	},
];

export const PRICING_COMPARISON_ROWS = [
	{ feature: "Document Uploads", free: "4", basic: "10", standard: "50", enterprise: "Unlimited" },
	{
		feature: "AI Conversations",
		free: "100 / month",
		basic: "1,000 / month",
		standard: "5,000 / month",
		enterprise: "Custom",
	},
	{ feature: "Chat History", free: "5", basic: "50", standard: "Full", enterprise: "Unlimited" },
	{ feature: "Lead Storage", free: "5", basic: "50", standard: "Unlimited", enterprise: "Unlimited" },
	{ feature: "Widget Customization", free: "Basic", basic: "Standard", standard: "Advanced", enterprise: "Advanced" },
	{ feature: "Witzo Branding", free: "Yes", basic: "Yes", standard: "Yes", enterprise: "No" },
	{ feature: "Chat Limit Fallback Form", free: "No", basic: "Yes", standard: "Yes", enterprise: "Yes" },
	{ feature: "Visitor Chat Rating", free: "No", basic: "Yes", standard: "Yes", enterprise: "Yes" },
	{ feature: "Auto Follow-up Email", free: "No", basic: "Yes", standard: "Yes", enterprise: "Yes" },
	{ feature: "Real-time Lead Notifications", free: "No", basic: "Yes", standard: "Yes", enterprise: "Yes" },
	{ feature: "Analytics", free: "No", basic: "No", standard: "Advanced", enterprise: "Advanced" },
	{ feature: "CRM Integrations", free: "No", basic: "No", standard: "Coming soon", enterprise: "Custom" },
	{ feature: "API Access", free: "No", basic: "No", standard: "No", enterprise: "Yes" },
	{ feature: "White-Label", free: "No", basic: "No", standard: "No", enterprise: "Yes" },
	{ feature: "Custom AI Behavior", free: "No", basic: "No", standard: "No", enterprise: "Yes" },
	{ feature: "Multi-language Support", free: "No", basic: "No", standard: "Yes", enterprise: "Yes" },
	{ feature: "Team Members", free: "1", basic: "2", standard: "5", enterprise: "Unlimited" },
	{ feature: "Supported Websites", free: "1", basic: "1", standard: "3", enterprise: "Unlimited" },
	{ feature: "Widget Instances", free: "1", basic: "1", standard: "3", enterprise: "Unlimited" },
	{ feature: "Support", free: "Email", basic: "Priority Email", standard: "Priority Email", enterprise: "Dedicated" },
	{ feature: "Onboarding Assistance", free: "No", basic: "No", standard: "Yes", enterprise: "Yes" },
] as const;
