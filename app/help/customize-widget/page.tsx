import CustomizeWidget from "@/components/Organisms/Help/CustomizeWidget/CustomizeWidget";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("customize-widget");
}

const page = () => {
	return (
		<>
			<CustomizeWidget />
		</>
	);
};

export default page;
