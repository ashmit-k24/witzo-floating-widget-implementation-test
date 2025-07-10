import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	// Check for explicit environment variable first, then fallback to NODE_ENV
	const isProduction =
		process.env.WITZO_APPLICATION_ENV === "prod" ||
		process.env.WITZO_APPLICATION_ENV === "production" ||
		(process.env.NODE_ENV === "production" &&
			process.env.WITZO_APPLICATION_ENV !== "dev" &&
			process.env.WITZO_APPLICATION_ENV !== "development");

	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	console.log(process.env, "process.env");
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
