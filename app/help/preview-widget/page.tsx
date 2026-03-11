import PreviewWidget from "@/components/Organisms/Help/PreviewWidget/PreviewWidget";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("preview-widget");
}

const page = () => {
	return (
		<>
			<PreviewWidget />
		</>
	);
};

export default page;
