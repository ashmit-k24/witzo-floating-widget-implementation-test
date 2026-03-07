export interface HelpPage {
	title: string;
	slug: string;
	content: string;
	sections?: {
		title: string;
		items: string[];
	}[];
}

export interface HelpSidebarItem {
	title: string;
	slug?: string;
	items?: {
		title: string;
		slug: string;
	}[];
}

export const helpSidebarData: HelpSidebarItem[] = [
	// {
	// 	title: "Getting Started ",
	// 	slug: "getting-started",
	// },
	{
		title: "Start",
		items: [
			{ title: "Overview", slug: "overview" },
			{ title: "How It Works", slug: "how-it-works" },
			{ title: "Sign Up", slug: "sign-up" },
			{ title: "Login", slug: "sign-up#google-login" },
			{ title: "Conversations", slug: "conversations" },
			{ title: "Next Steps", slug: "next-steps" },
		],
	},
	{
		title: "Training",
		items: [
			{ title: "Add Website", slug: "add-website" },
			{ title: "Scraping", slug: "scraping" },
			{ title: "Pages", slug: "pages" },
			{ title: "Exclusions", slug: "exclusions" },
			{ title: "Documents", slug: "documents" },
			{ title: "Training Time", slug: "training-time" },
			{ title: "Retraining", slug: "retraining" },
			{ title: "Updates", slug: "updates" },
			{ title: "Private Sites", slug: "private-sites" },
			{ title: "Languages", slug: "languages" },
		],
	},
	{
		title: "Customize",
		items: [
			{ title: "Colors", slug: "colors" },
			{ title: "Assistant Name", slug: "assistant-name" },
			{ title: "Logo", slug: "logo" },
			{ title: "Welcome Message", slug: "welcome-message" },
			{ title: "Branding", slug: "branding" },
			{ title: "Preview", slug: "preview" },
		],
	},
	{
		title: "Install",
		items: [
			{ title: "WordPress", slug: "wordpress" },
			{ title: "Shopify", slug: "shopify" },
			{ title: "HTML", slug: "html" },
			{ title: "Embed Code", slug: "embed-code" },
			{ title: "Troubleshooting", slug: "troubleshooting" },
			{ title: "Testing", slug: "testing" },
			{ title: "Multi-Site", slug: "multi-site" },
		],
	},
	{
		title: "Usage",
		items: [
			{ title: "Conversations", slug: "conversations" },
			{ title: "Limits", slug: "limits" },
			{ title: "Reset Cycle", slug: "reset-cycle" },
			{ title: "Limit Reached", slug: "limit-reached" },
			{ title: "Lead Form", slug: "lead-form" },
			{ title: "Add Credits", slug: "add-credits" },
			{ title: "Usage Tracking", slug: "usage-tracking" },
		],
	},
	{
		title: "Analytics",
		items: [
			{ title: "Leads", slug: "leads" },
			{ title: "Export", slug: "export" },
			{ title: "Summaries", slug: "summaries" },
			{ title: "Ratings", slug: "ratings" },
			{ title: "Follow-ups", slug: "follow-ups" },
			{ title: "CRM", slug: "crm" },
		],
	},
	{
		title: "Billing",
		items: [
			{ title: "Free Plan", slug: "free-plan" },
			{ title: "Basic Plan", slug: "basic-plan" },
			{ title: "Enterprise Plan", slug: "enterprise-plan" },
			{ title: "Upgrade", slug: "upgrade" },
			{ title: "Cancel", slug: "cancel" },
			{ title: "Refunds", slug: "refunds" },
			{ title: "Payments", slug: "payments" },
		],
	},
	{
		title: "Security",
		items: [
			{ title: "Data Security", slug: "data-security" },
			{ title: "Data Storage", slug: "data-storage" },
			{ title: "Hosting", slug: "hosting" },
			{ title: "Encryption", slug: "encryption" },
			{ title: "GDPR", slug: "gdpr" },
			{ title: "Data Deletion", slug: "data-deletion" },
		],
	},
	{
		title: "Developers",
		items: [
			{ title: "API", slug: "api" },
			{ title: "Webhooks", slug: "webhooks" },
			{ title: "CRM Integration", slug: "crm-integration" },
			{ title: "Languages", slug: "languages" },
			{ title: "AI Tone", slug: "ai-tone" },
			{ title: "White Label", slug: "white-label" },
		],
	},
	{
		title: "Updates",
		items: [
			{ title: "Changelog", slug: "changelog" },
			{ title: "Roadmap", slug: "roadmap" },
			{ title: "Requests", slug: "requests" },
			{ title: "Status", slug: "status" },
		],
	},
];
