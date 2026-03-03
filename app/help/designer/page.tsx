import HelpContent from "@/components/Organisms/Help/HelpContent";

export default function DesignerPage() {
	const pageData = {
		title: "Getting Started Guide for Designers",
		slug: "designer",
		content:
			"The Witzo Design System is used to communicate Witzo's brand identity and user interface components. Witzo user interfaces are as varied as their uses, ranging from inspiring websites to applications for a particular service. The aim is to create solutions that provide a well-balanced, system-wide user experience that seamlessly transitions from the app to the vehicle using a core set of components, modules, and animations.",
		sections: [
			{
				title: "Installation",
				items: ["Install the Witzo Type Font", "Install Tooling (Figma Kits)"],
			},
		],
	};

	return <HelpContent pageData={pageData} />;
}
