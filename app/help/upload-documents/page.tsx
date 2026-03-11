import UploadDocuments from "@/components/Organisms/Help/UploadDocuments/UploadDocuments";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("upload-documents");
}

const page = () => {
	return (
		<>
			<UploadDocuments />
		</>
	);
};

export default page;
