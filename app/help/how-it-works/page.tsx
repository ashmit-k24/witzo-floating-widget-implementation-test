import HowItWorks from "@/components/Organisms/Help/HowItWorks/HowItWorks";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("how-it-works");
}

const page = () => {
	return (
		<>
			<HowItWorks />
		</>
	);
};

export default page;
