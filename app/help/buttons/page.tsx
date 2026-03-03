import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function ButtonsPage() {
	const pageData = {
		title: "Buttons",
		slug: "buttons",
		content: "Guide to button variants, states, and usage patterns.",
	};

	return <HelpContent pageData={pageData} />;
}
