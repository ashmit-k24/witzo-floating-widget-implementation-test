import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function ApiReferencePage() {
	const pageData = {
		title: "API Reference",
		slug: "api-reference",
		content: "Detailed documentation for the Witzo AI API, including endpoints, authentication, and rate limiting.",
	};

	return <HelpContent pageData={pageData} />;
}
