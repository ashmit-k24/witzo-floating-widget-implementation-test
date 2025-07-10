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
	// Check for explicit environment variable first, then fallback to NODE_ENV
	const isProd =
		process.env.WITZO_APPLICATION_ENV === "prod" ||
		process.env.WITZO_APPLICATION_ENV === "production" ||
		(process.env.NODE_ENV === "production" &&
			process.env.WITZO_APPLICATION_ENV !== "dev" &&
			process.env.WITZO_APPLICATION_ENV !== "development");

	const canonicalUrl = `${baseUrl?.replace(/\/$/, "")}/${seoData.slug}`.replace(/\/+$/, "");

	const imageUrl = seoData.image || IMAGE_URLS.NO_IMG_PLACEHOLDER;

	const metadata: Metadata = {
		title: seoData.title,
		description: seoData.description,
		robots: {
			index: isProd ? true : false,
			follow: isProd ? true : false,
		},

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
