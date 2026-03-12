import PlanComparison from "@/components/Organisms/Help/PlanComparison/PlanComparison";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("plan-comparison");
}

const page = () => {
	return (
		<>
			<PlanComparison />
		</>
	);
};

export default page;
