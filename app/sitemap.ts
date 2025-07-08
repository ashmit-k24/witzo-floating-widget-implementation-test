import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	const now = new Date().toISOString();

	const routes = ["/", "/about-us", "/ai-agent-ecommerce", "/ai-chat-agent", "/ai-voice-agent", "/contact-us"];

	return routes.map((route) => ({
		url: `${baseUrl}${route}`,
		lastModified: now,
	}));
}
