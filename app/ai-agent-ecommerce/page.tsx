import AiAgentEcommerce from "@/components/Organisms/AiAgentEcommerce/AiAgentEcommerce";
import { aiAgentEcommerceSeo } from "@/data/seo/aiAgentEcommerce.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(aiAgentEcommerceSeo, baseUrl);
}

export default function Page() {
	return <AiAgentEcommerce />;
}
