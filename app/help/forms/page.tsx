import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function FormsPage() {
	const pageData = {
		title: "Forms",
		slug: "forms",
		content: "Best practices for building accessible and user-friendly forms with our input components.",
	};

	return <HelpContent pageData={pageData} />;
}
