import AboutUsPage from "@/components/Organisms/AboutUs/AboutUs";
import { aboutUsSeo } from "@/data/seo/aboutUs.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	return getMetatags(aboutUsSeo, baseUrl);
}

export default function Page() {
	return <AboutUsPage />;
}
