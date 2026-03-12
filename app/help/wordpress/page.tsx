import Wordpress from "@/components/Organisms/Help/Wordpress/Wordpress";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("wordpress");
}

const page = () => {
	return (
		<>
			<Wordpress />
		</>
	);
};

export default page;
