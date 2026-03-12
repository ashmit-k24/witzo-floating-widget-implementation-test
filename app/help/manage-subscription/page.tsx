import ManageSubscription from "@/components/Organisms/Help/ManageSubscription/ManageSubscription";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("manage-subscription");
}

const page = () => {
	return (
		<>
			<ManageSubscription />
		</>
	);
};

export default page;
