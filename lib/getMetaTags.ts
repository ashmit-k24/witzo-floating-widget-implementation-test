// This utility is intended for server-side usage only (e.g., in Next.js generateMetadata or server components).
// Do NOT import into client components.
import { IMAGE_URLS } from "@/constants/images.constants";
import { Metadata } from "next";

export function getMetatags(
	seoData: {
		slug: string;
		title: string;
		description: string;
		image?: string;
	},
	baseUrl?: string,
): Metadata {
	// Consider both APP_ENV and NODE_ENV for production check
	const isProd =
		process.env.APP_ENV === "prod" || process.env.APP_ENV === "production" || process.env.NODE_ENV === "production";

	const canonicalUrl = `${baseUrl?.replace(/\/$/, "")}/${seoData.slug}`.replace(/\/+$/, "");

	const imageUrl = seoData.image || IMAGE_URLS.NO_IMG_PLACEHOLDER;

	const metadata: Metadata = {
		title: seoData.title,
		description: seoData.description,
		robots: {
			index: isProd ? true : false,
			follow: true,
		},
		// Only include these tags in production
		...(isProd && {
			alternates: {
				canonical: canonicalUrl,
			},
			openGraph: {
				url: canonicalUrl,
				title: seoData.title,
				description: seoData.description,
				type: "website",
				siteName: "Witzo",
				images: [
					{
						url: imageUrl,
						width: 1200,
						height: 630,
					},
				],
			},
			twitter: {
				card: "summary_large_image",
				title: seoData.title,
				description: seoData.description,
				images: [imageUrl],
			},
		}),
	};

	return metadata;
}
