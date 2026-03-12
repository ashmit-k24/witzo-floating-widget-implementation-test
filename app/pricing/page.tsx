import PricingPage from "@/components/Organisms/PricingPage/PricingPage";
import { pricingSeo } from "@/data/seo/Pricing.seo";
import { getMetatags } from "@/lib/getMetaTags";
import { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(pricingSeo, baseUrl);
}

const page = () => {
	return (
		<>
			<PricingPage />
		</>
	);
};

export default page;
