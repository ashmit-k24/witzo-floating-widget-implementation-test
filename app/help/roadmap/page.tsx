import RoadMap from "@/components/Organisms/Help/RoadMap/RoadMap";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("roadmap");
}

const page = () => {
	return (
		<>
			<RoadMap />
		</>
	);
};

export default page;
