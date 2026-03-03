import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function CardsPage() {
	const pageData = {
		title: "Cards",
		slug: "cards",
		content: "Using cards to organize content and actions into logical groups.",
	};

	return <HelpContent pageData={pageData} />;
}
