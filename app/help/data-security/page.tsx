import DataSecurity from "@/components/Organisms/Help/DataSecurity/DataSecurity";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("data-security");
}

const page = () => {
	return (
		<>
			<DataSecurity />
		</>
	);
};

export default page;
