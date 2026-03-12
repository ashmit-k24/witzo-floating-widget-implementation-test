import SignUp from "@/components/Organisms/Help/SignUp/SignUp";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("sign-up");
}

const page = () => {
	return (
		<>
			<SignUp />
		</>
	);
};

export default page;
