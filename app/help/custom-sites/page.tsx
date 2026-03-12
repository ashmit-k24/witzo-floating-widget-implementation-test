import CustomSites from "@/components/Organisms/Help/CustomSites/CustomSites";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("custom-sites");
}

const page = () => {
	return (
		<>
			<CustomSites />
		</>
	);
};

export default page;
