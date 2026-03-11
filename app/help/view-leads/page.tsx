import ViewLeads from "@/components/Organisms/Help/ViewLeads/ViewLeads";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("view-leads");
}

const page = () => {
	return (
		<>
			<ViewLeads />
		</>
	);
};

export default page;
