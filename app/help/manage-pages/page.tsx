import ManagePages from "@/components/Organisms/Help/ManagePages/ManagePages";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("manage-pages");
}

const page = () => {
	return (
		<>
			<ManagePages />
		</>
	);
};

export default page;
