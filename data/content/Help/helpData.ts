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
		title: "Getting Started ",
		slug: "getting-started",
	},
	{
		title: "Introduction",
		items: [
			{ title: "Welcome", slug: "welcome" },
			{ title: "Introduction", slug: "introduction" },
		],
	},
	{
		title: "Getting Started",
		items: [
			{
				title: "Designer",
				slug: "designer",
			},
			{
				title: "Developer",
				slug: "developer",
			},
		],
	},
	{
		title: "Brand Identity",
		items: [
			{ title: "Logos", slug: "logos" },
			{ title: "Colors", slug: "colors" },
			{ title: "Typography", slug: "typography" },
		],
	},
	{
		title: "Global Components",
		items: [
			{ title: "Buttons", slug: "buttons" },
			{ title: "Cards", slug: "cards" },
			{ title: "Forms", slug: "forms" },
		],
	},
	{
		title: "API Reference",
		slug: "api-reference",
	},
];
