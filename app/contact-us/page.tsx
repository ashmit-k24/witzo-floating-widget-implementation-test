// app/contact-us/page.tsx
import ContactPage from "@/components/Organisms/ContactUs/ContactUs";
import { contactUsSeo } from "@/data/seo/contactUs.seo";
import { getMetatags } from "@/lib/getMetaTags";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
	const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "";
	return getMetatags(contactUsSeo, baseUrl);
}

export default function Page() {
	return (
		<>
			<ContactPage />
		</>
	);
}
