import HomePage from "@/components/Organisms/Home/HomePage";
import { homePageSeo } from "@/data/seo/homePage.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.BASE_URL || "https://www.witzo.ai";

	return getMetatags(homePageSeo, baseUrl);
}

export default function Home() {
	return <>
    
    <HomePage />
  <Script
					src="https://api.witzo.ai/api/v1/embed/wk_3823d1bd61cf4ea9bbd8810091e0b494.js"
					strategy="afterInteractive"
				/>
  </>;
}
