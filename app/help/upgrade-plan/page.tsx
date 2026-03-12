import UpgradePlan from "@/components/Organisms/Help/UpgradePlan/UpgradePlan";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("upgrade-plan");
}

const page = () => {
	return (
		<>
			<UpgradePlan />
		</>
	);
};

export default page;
