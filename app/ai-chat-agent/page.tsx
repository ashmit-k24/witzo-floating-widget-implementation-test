// app/ai-chat-agent/page.tsx
import AiChatAgentPage from "@/components/Organisms/AiChatAgent/AiChatAgentPage";
import { aiChatAgentSeo } from "@/data/seo/aiChatAgent.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
	return getMetatags(aiChatAgentSeo, baseUrl);
}

export default function Page() {
	return <AiChatAgentPage />;
}
