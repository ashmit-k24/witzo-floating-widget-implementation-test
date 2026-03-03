import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function TypographyPage() {
	const pageData = {
		title: "Typography",
		slug: "typography",
		content: "Typefaces, font sizes, and weights used across the Witzo ecosystem.",
	};

	return <HelpContent pageData={pageData} />;
}
