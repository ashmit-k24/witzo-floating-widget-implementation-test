import VoiceAgentPage from "@/components/Organisms/VoiceAgent/VoiceAgentPage";
import { voiceAgentSeo } from "@/data/seo/voiceAgent.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(voiceAgentSeo, baseUrl);
}

export default function Page() {
	return <VoiceAgentPage />;
}
