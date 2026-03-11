import WhiteLabel from "@/components/Organisms/Help/WhiteLabel/WhiteLabel";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("white-label");
}

const page = () => {
	return (
		<>
			<WhiteLabel />
		</>
	);
};

export default page;
