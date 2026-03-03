import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function IntroductionPage() {
	const pageData = {
		title: "Introduction",
		slug: "introduction",
		content:
			"Learn about the Witzo ecosystem and how our various components and services work together to provide a seamless experience.",
	};

	return <HelpContent pageData={pageData} />;
}
