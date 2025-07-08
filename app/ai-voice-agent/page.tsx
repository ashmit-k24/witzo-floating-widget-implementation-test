import VoiceAgentPage from "@/components/Organisms/VoiceAgent/VoiceAgentPage";
import { voiceAgentSeo } from "@/data/seo/voiceAgent.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
	return getMetatags(voiceAgentSeo, baseUrl);
}

export default function Page() {
	return <VoiceAgentPage />;
}
