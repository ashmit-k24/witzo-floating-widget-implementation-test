import ImproveAnswers from "@/components/Organisms/Help/ImproveAnswers/ImproveAnswers";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("improve-answers");
}

const page = () => {
	return (
		<>
			<ImproveAnswers />
		</>
	);
};

export default page;
