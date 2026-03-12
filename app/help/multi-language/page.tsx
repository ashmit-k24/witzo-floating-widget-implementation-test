import MultiLanguage from "@/components/Organisms/Help/MultiLanguage/MultiLanguage";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("multi-language");
}

const page = () => {
	return (
		<>
			<MultiLanguage />
		</>
	);
};

export default page;
