import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const isProduction =
		process.env.APP_ENV === "prod" || process.env.APP_ENV === "production" || process.env.NODE_ENV === "production";
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	if (isProduction) {
		return {
			rules: {
				userAgent: "*",
				allow: "/",
			},
			sitemap: `${baseUrl}/sitemap.xml`,
		};
	} else {
		return {
			rules: {
				userAgent: "*",
				disallow: "/",
			},
		};
	}
}
