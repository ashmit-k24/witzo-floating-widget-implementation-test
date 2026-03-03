import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function LogosPage() {
	const pageData = {
		title: "Logos",
		slug: "logos",
		content: "Guidelines and assets for using the Witzo brand logos.",
	};

	return <HelpContent pageData={pageData} />;
}
