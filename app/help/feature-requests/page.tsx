import FeatureRequests from "@/components/Organisms/Help/FeatureRequests/FeatureRequests";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("feature-requests");
}

const page = () => {
	return (
		<>
			<FeatureRequests />
		</>
	);
};

export default page;
