import TroubleShooting from "@/components/Organisms/Help/TroubleShooting/TroubleShooting";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("troubleshooting");
}

const page = () => {
	return (
		<>
			<TroubleShooting />
		</>
	);
};

export default page;
