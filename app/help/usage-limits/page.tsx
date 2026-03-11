import UsageLimits from "@/components/Organisms/Help/UsageLimits/UsageLimits";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("usage-limits");
}

const page = () => {
	return (
		<>
			<UsageLimits />
		</>
	);
};

export default page;
