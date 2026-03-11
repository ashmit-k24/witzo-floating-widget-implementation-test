import ManageUsage from "@/components/Organisms/Help/ManageUsage/ManageUsage";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("manage-usage");
}

const page = () => {
	return (
		<>
			<ManageUsage />
		</>
	);
};

export default page;
