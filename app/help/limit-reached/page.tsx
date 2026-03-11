import LimitReached from "@/components/Organisms/Help/LimitReached/LimitReached";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("limit-reached");
}

const page = () => {
	return (
		<>
			<LimitReached />
		</>
	);
};

export default page;
