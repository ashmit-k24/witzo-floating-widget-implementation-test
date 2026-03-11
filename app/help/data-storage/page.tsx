import DataStorage from "@/components/Organisms/Help/DataStorage/DataStorage";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("data-storage");
}

const page = () => {
	return (
		<>
			<DataStorage />
		</>
	);
};

export default page;
