import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function DeveloperPage() {
	const pageData = {
		title: "Getting Started Guide for Developers",
		slug: "developer",
		content:
			"Learn how to integrate Witzo's components into your development workflow. We provide a set of React components and Tailwind CSS utilities to help you build fast and consistent user interfaces.",
		sections: [
			{
				title: "Setup",
				items: ["npm install @witzo/components", "Configure tailwind.config.ts", "Import base styles"],
			},
		],
	};

	return <HelpContent pageData={pageData} />;
}
