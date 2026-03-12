import WhatIsConversation from "@/components/Organisms/Help/WhatIsConversation/WhatIsConversation";
import { getHelpMetadata } from "@/data/seo/dashboard/help.seo";
import type { Metadata } from "next";
import React from "react";

export async function generateMetadata(): Promise<Metadata> {
	return getHelpMetadata("what-is-conversation");
}

const page = () => {
	return (
		<>
			<WhatIsConversation />
		</>
	);
};

export default page;
