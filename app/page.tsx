import HomePage from "@/components/Organisms/Home/HomePage";
import { homePageSeo } from "@/data/seo/homePage.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "";
	console.log(process.env, "process.env");
	return getMetatags(homePageSeo, baseUrl);
}

export default function Home() {
	return <HomePage />;
}
