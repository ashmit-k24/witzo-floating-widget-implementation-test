import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = process.env.BASE_URL || "https://witzo.ai";
	const now = new Date().toISOString();

	const appDir = path.join(process.cwd(), "app");
	const routes: string[] = [];

	const rootPageExists = fs.existsSync(path.join(appDir, "page.tsx")) || fs.existsSync(path.join(appDir, "page.jsx"));

	if (rootPageExists) {
		routes.push("/");
	}

	const entries = fs.readdirSync(appDir, { withFileTypes: true });
	entries.forEach((entry) => {
		if (entry.isDirectory() && entry.name !== "api") {
			routes.push(`/${entry.name}`);
		}
	});

	return routes.map((route) => ({
		url: `${baseUrl}${route}`,
		lastModified: now,
		priority: route === "/" ? 1.0 : 0.8,
	}));
}
