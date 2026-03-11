import AddWebsite from "@/components/Organisms/Help/AddWebsite/AddWebsite";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("add-website");
}

const page = () => {
	return (
		<>
			<AddWebsite />
		</>
	);
};

export default page;
