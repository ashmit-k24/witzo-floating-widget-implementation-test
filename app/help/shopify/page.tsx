import Shopify from "@/components/Organisms/Help/Shopify/Shopify";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("shopify");
}

const page = () => {
	return (
		<>
			<Shopify />
		</>
	);
};

export default page;
