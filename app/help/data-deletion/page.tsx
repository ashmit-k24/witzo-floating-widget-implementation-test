import DataDeletion from "@/components/Organisms/Help/DataDeletion/DataDeletion";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("data-deletion");
}

const page = () => {
	return (
		<>
			<DataDeletion />
		</>
	);
};

export default page;
