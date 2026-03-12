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
	{
		title: "Overview",
		items: [
			{ title: "Overview", slug: "overview" },
			{ title: "Capabilities", slug: "overview#capabilities" },
			{ title: "How It Works", slug: "how-it-works" },
			{ title: "Sign Up", slug: "sign-up" },
			{ title: "Login", slug: "sign-up#google-login" },
			{ title: "Use Cases", slug: "overview#use-cases" },
			{ title: "Architecture", slug: "overview#architecture" },
			{ title: "Limitations", slug: "overview#limitations" },
		],
	},
	{
		title: "Training",
		items: [
			{ title: "Add Website", slug: "add-website" },
			{ title: "Manage Pages", slug: "manage-pages" },
			{ title: "Upload Documents", slug: "upload-documents" },
			{ title: "Retrain AI", slug: "retrain-ai" },
			{ title: "Improve Answers", slug: "improve-answers" },
		],
	},
	{
		title: "Widget",
		items: [
			{ title: "Customize Widget", slug: "customize-widget" },
			{ title: "Preview Widget", slug: "preview-widget" },
			{ title: "White Label", slug: "white-label" },
		],
	},
	{
		title: "Installation",
		items: [
			{ title: "WordPress", slug: "wordpress" },
			{ title: "Shopify", slug: "shopify" },
			{ title: "Custom Sites", slug: "custom-sites" },
			{ title: "Troubleshooting", slug: "troubleshooting" },
		],
	},
	{
		title: "Conversations",
		items: [
			{ title: "What is Conversation", slug: "what-is-conversation" },
			{ title: "Usage Limits", slug: "usage-limits" },
			{ title: "Limit Reached", slug: "limit-reached" },
			{ title: "Manage Usage", slug: "manage-usage" },
		],
	},
	{
		title: "Leads",
		items: [
			{ title: "View Leads", slug: "view-leads" },
			{ title: "Follow-up Emails", slug: "follow-up-emails" },
			{ title: "Visitor Ratings", slug: "visitor-ratings" },
		],
	},
	// {
	// 	title: "Analytics",
	// 	items: [{ title: "Dashboard Metrics", slug: "dashboard-metrics" }],
	// },
	{
		title: "Billing",
		items: [
			{ title: "Plan Comparison", slug: "plan-comparison" },
			{ title: "Upgrade Plan", slug: "upgrade-plan" },
			{ title: "Manage Subscription", slug: "manage-subscription" },
		],
	},
	{
		title: "Security",
		items: [
			{ title: "Data Security", slug: "data-security" },
			{ title: "Data Storage", slug: "data-storage" },
			{ title: "Data Deletion", slug: "data-deletion" },
		],
	},
	{
		title: "Advanced",
		items: [
			{ title: "Multi-language", slug: "multi-language" },
			{ title: "CRM Integration", slug: "crm-integration" },
			{ title: "Roadmap", slug: "roadmap" },
			{ title: "Feature Requests", slug: "feature-requests" },
		],
	},
];
