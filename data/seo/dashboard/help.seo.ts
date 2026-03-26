import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

type HelpSeoEntry = {
	slug: string;
	title: string;
	description: string;
};

export const helpSeoData = {
	help: {
		slug: "help",
		title: "Witzo Help Center | Product Guides and Support Docs",
		description:
			"Explore the Witzo help center for setup guides, dashboard walkthroughs, widget customization tips, billing answers, and troubleshooting support.",
	},
	overview: {
		slug: "help/overview",
		title: "Help Overview | Witzo Help Center",
		description:
			"Start with the Witzo help overview to understand the platform, core capabilities, setup flow, architecture, use cases, and product limitations.",
	},
	"add-website": {
		slug: "help/add-website",
		title: "Add Website Help | Witzo Help Center",
		description:
			"Learn how to add a website in Witzo, connect pages for training, and prepare your content source so your AI agent can start learning correctly.",
	},
	"crm-integration": {
		slug: "help/crm-integration",
		title: "CRM Integration Help | Witzo Help Center",
		description:
			"Understand how Witzo CRM integrations work so you can connect customer data, automate workflows, and route conversations into your sales process.",
	},
	"custom-sites": {
		slug: "help/custom-sites",
		title: "Custom Sites Help | Witzo Help Center",
		description:
			"Follow the Witzo custom sites guide to install your AI widget on non-standard websites and connect custom-built experiences with confidence.",
	},
	"customize-widget": {
		slug: "help/customize-widget",
		title: "Customize Widget Help | Witzo Help Center",
		description:
			"Customize your Witzo widget appearance, branding, behavior, and chat experience so it fits your website and customer journey.",
	},
	"dashboard-metrics": {
		slug: "help/dashboard-metrics",
		title: "Dashboard Metrics Help | Witzo Help Center",
		description:
			"Review Witzo dashboard metrics to understand conversations, usage, performance trends, and the analytics that matter most for your AI agent.",
	},
	"data-deletion": {
		slug: "help/data-deletion",
		title: "Data Deletion Help | Witzo Help Center",
		description:
			"See how data deletion works in Witzo, what gets removed, and how to manage deletion requests while staying aligned with your privacy workflows.",
	},
	"data-security": {
		slug: "help/data-security",
		title: "Data Security Help | Witzo Help Center",
		description:
			"Learn how Witzo approaches data security, access controls, and protection practices for AI agent content, conversations, and customer information.",
	},
	"data-storage": {
		slug: "help/data-storage",
		title: "Data Storage Help | Witzo Help Center",
		description:
			"Understand where and how Witzo stores training content, conversation data, and supporting records used by your AI assistant.",
	},
	"feature-requests": {
		slug: "help/feature-requests",
		title: "Feature Requests Help | Witzo Help Center",
		description:
			"Submit and manage Witzo feature requests so your team can share product ideas, request improvements, and influence upcoming platform updates.",
	},
	"follow-up-emails": {
		slug: "help/follow-up-emails",
		title: "Follow-up Emails Help | Witzo Help Center",
		description:
			"Use Witzo follow-up email guidance to understand how lead follow-ups work and how to keep post-conversation outreach organized.",
	},
	"how-it-works": {
		slug: "help/how-it-works",
		title: "How It Works Help | Witzo Help Center",
		description:
			"Learn how Witzo works from training to deployment, including data ingestion, agent responses, widget setup, and day-to-day usage.",
	},
	"improve-answers": {
		slug: "help/improve-answers",
		title: "Improve Answers Help | Witzo Help Center",
		description:
			"Improve your Witzo AI answers by refining training sources, retraining content, and adjusting the information your agent uses in conversations.",
	},
	"limit-reached": {
		slug: "help/limit-reached",
		title: "Limit Reached Help | Witzo Help Center",
		description:
			"Find out what happens when you hit Witzo usage limits and what steps to take next to restore access or expand capacity.",
	},
	"manage-pages": {
		slug: "help/manage-pages",
		title: "Manage Pages Help | Witzo Help Center",
		description:
			"Manage trained website pages in Witzo, review indexed content, remove outdated sources, and keep your AI knowledge base accurate.",
	},
	"manage-subscription": {
		slug: "help/manage-subscription",
		title: "Manage Subscription Help | Witzo Help Center",
		description:
			"Manage your Witzo subscription, billing preferences, and active plan details so your account stays aligned with your team's needs.",
	},
	"manage-usage": {
		slug: "help/manage-usage",
		title: "Manage Usage Help | Witzo Help Center",
		description:
			"Track and manage Witzo usage to stay on top of conversations, limits, and consumption patterns across your AI agent setup.",
	},
	"multi-language": {
		slug: "help/multi-language",
		title: "Multi-language Help | Witzo Help Center",
		description:
			"See how Witzo supports multi-language experiences so you can serve users in more than one language with better consistency.",
	},
	"next-steps": {
		slug: "help/next-steps",
		title: "Next Steps Help | Witzo Help Center",
		description:
			"Review the recommended next steps after setup in Witzo so you can keep improving training, deployment, and customer conversations.",
	},
	"plan-comparison": {
		slug: "help/plan-comparison",
		title: "Plan Comparison Help | Witzo Help Center",
		description:
			"Compare Witzo plans to understand features, limits, and which option best fits your usage, team size, and AI support goals.",
	},
	"preview-widget": {
		slug: "help/preview-widget",
		title: "Preview Widget Help | Witzo Help Center",
		description:
			"Preview your Witzo widget before launch so you can review styling, behavior, and customer-facing changes with confidence.",
	},
	"retrain-ai": {
		slug: "help/retrain-ai",
		title: "Retrain AI Help | Witzo Help Center",
		description:
			"Retrain your Witzo AI agent after updating website pages or documents so answers stay accurate and aligned with your latest content.",
	},
	roadmap: {
		slug: "help/roadmap",
		title: "Roadmap Help | Witzo Help Center",
		description:
			"Check the Witzo roadmap to understand planned improvements, future capabilities, and the direction of the product.",
	},
	shopify: {
		slug: "help/shopify",
		title: "Shopify Installation Help | Witzo Help Center",
		description:
			"Install Witzo on Shopify with step-by-step help for embedding the widget, validating the setup, and getting your store live quickly.",
	},
	"sign-up": {
		slug: "help/sign-up",
		title: "Sign Up Help | Witzo Help Center",
		description:
			"Use the Witzo sign up guide to create your account, access the dashboard, and begin training and deploying your AI agent.",
	},
	troubleshooting: {
		slug: "help/troubleshooting",
		title: "Troubleshooting Help | Witzo Help Center",
		description:
			"Troubleshoot common Witzo setup, widget, training, and integration issues with quick guidance for resolving blockers.",
	},
	"upgrade-plan": {
		slug: "help/upgrade-plan",
		title: "Upgrade Plan Help | Witzo Help Center",
		description:
			"Upgrade your Witzo plan with confidence by reviewing when to move up, what changes, and how added capacity supports growth.",
	},
	"upload-documents": {
		slug: "help/upload-documents",
		title: "Upload Documents Help | Witzo Help Center",
		description:
			"Upload documents to Witzo for training so your AI agent can learn from PDFs and other supported files beyond website content.",
	},
	"usage-limits": {
		slug: "help/usage-limits",
		title: "Usage Limits Help | Witzo Help Center",
		description:
			"Understand Witzo usage limits across plans, conversations, and features so you can plan capacity before hitting thresholds.",
	},
	"view-leads": {
		slug: "help/view-leads",
		title: "View Leads Help | Witzo Help Center",
		description:
			"View and manage leads captured by Witzo so you can review contact details, conversation context, and follow-up opportunities.",
	},
	"visitor-ratings": {
		slug: "help/visitor-ratings",
		title: "Visitor Ratings Help | Witzo Help Center",
		description:
			"See how visitor ratings work in Witzo and use feedback signals to improve chat agent quality and customer satisfaction.",
	},
	"what-is-conversation": {
		slug: "help/what-is-conversation",
		title: "What Is Conversation Help | Witzo Help Center",
		description:
			"Learn what counts as a conversation in Witzo so you can measure usage correctly and understand how sessions are tracked.",
	},
	"white-label": {
		slug: "help/white-label",
		title: "White Label Help | Witzo Help Center",
		description:
			"Set up Witzo white labeling so your widget and customer-facing experience align with your own brand identity.",
	},
	wordpress: {
		slug: "help/wordpress",
		title: "WordPress Installation Help | Witzo Help Center",
		description:
			"Install Witzo on WordPress with guidance for widget setup, embedding, and validating that your AI assistant is live on-site.",
	},
} satisfies Record<string, HelpSeoEntry>;

export type HelpSeoSlug = keyof typeof helpSeoData;

export function getHelpMetadata(slug: HelpSeoSlug): Metadata {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(helpSeoData[slug], baseUrl);
}
