// lib/getMetaTags.ts
import { Metadata } from "next";
import { IMAGE_URLS } from "@/constants/images.constants";

export function getMetatags(
	seoData: {
		slug: string;
		title: string;
		description: string;
		image?: string;
	},
	baseUrl?: string,
): Metadata {
	const isProd = process.env.APP_ENV === "prod" || process.env.APP_ENV === "production";

	const canonicalUrl = `${baseUrl?.replace(/\/$/, "")}/${seoData.slug}`.replace(/\/+$/, "");

	const imageUrl = seoData.image || IMAGE_URLS.NO_IMG_PLACEHOLDER;

	const metadata: Metadata = {
		title: seoData.title,
		description: seoData.description,
		robots: {
			index: isProd,
			follow: true,
		},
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
	};

	if (!isProd) {
		delete metadata.openGraph;
		delete metadata.twitter;
		delete metadata.alternates;
	}

	return metadata;
}
