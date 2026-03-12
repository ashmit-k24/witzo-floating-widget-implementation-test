import CrmIntegration from "@/components/Organisms/CrmIntegration/CrmIntegration";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("crm-integration");
}

const page = () => {
	return (
		<>
			<CrmIntegration />
		</>
	);
};

export default page;
