import DashboardMetrics from "@/components/Organisms/Help/DashboardMetrics/DashboardMetrics";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("dashboard-metrics");
}

const page = () => {
	return (
		<>
			<DashboardMetrics />
		</>
	);
};

export default page;
