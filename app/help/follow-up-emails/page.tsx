import FollowUpEmails from "@/components/Organisms/Help/FollowUpEmails/FollowUpEmails";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("follow-up-emails");
}

const page = () => {
	return (
		<>
			<FollowUpEmails />
		</>
	);
};

export default page;
