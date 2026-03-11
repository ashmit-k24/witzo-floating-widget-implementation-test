import RetrainAI from "@/components/Organisms/Help/RetrainAI/RetrainAI";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("retrain-ai");
}

const page = () => {
	return (
		<>
			<RetrainAI />
		</>
	);
};

export default page;
