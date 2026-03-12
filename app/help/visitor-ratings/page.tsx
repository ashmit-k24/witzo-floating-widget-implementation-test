import VisitorRatings from "@/components/Organisms/Help/VisitorRatings/VisitorRatings";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("visitor-ratings");
}

const page = () => {
	return (
		<>
			<VisitorRatings />
		</>
	);
};

export default page;
