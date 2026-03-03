import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function WelcomePage() {
	const pageData = {
		title: "Welcome to Witzo Help",
		slug: "welcome",
		content:
			"Witzo AI is an advanced platform offering intelligent solutions and tools to enhance productivity and streamline workflows. Our help center is designed to provide you with all the information you need to get the most out of our platform.",
	};

	return <HelpContent pageData={pageData} />;
}
