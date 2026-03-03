import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function ColorsPage() {
	const pageData = {
		title: "Colors",
		slug: "colors",
		content: "Our official color palette and how to use it in your projects.",
	};

	return <HelpContent pageData={pageData} />;
}
