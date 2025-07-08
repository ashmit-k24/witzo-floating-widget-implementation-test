import type { MetadataRoute } from "next";

// This function generates robots.txt rules dynamically based on environment
export default function robots(): MetadataRoute.Robots {
	const isProduction =
		process.env.APP_ENV === "prod" || process.env.APP_ENV === "production" || process.env.NODE_ENV === "production";

	if (isProduction) {
		return {
			rules: {
				userAgent: "*",
				allow: "/",
			},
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
