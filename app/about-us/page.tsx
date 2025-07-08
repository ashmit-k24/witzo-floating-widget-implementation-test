// app/about-us/page.tsx
import AboutUsPage from "@/components/Organisms/AboutUs/AboutUs";
import { aboutUsSeo } from "@/data/seo/aboutUs.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
	return getMetatags(aboutUsSeo, baseUrl);
}

export default function Page() {
	return;

	<>
		<AboutUsPage />
	</>;
}
