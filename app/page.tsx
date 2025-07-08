// app/page.tsx
import HomePage from "@/components/Organisms/Home/HomePage";
import { homePageSeo } from "@/data/seo/homePage.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
	return getMetatags(homePageSeo, baseUrl);
}

export default function Home() {
	return <HomePage />;
}
