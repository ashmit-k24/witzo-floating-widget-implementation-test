import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV !== "production";

const websiteContentSecurityPolicy = [
	"default-src 'self'",
	"base-uri 'self'",
	"frame-ancestors 'self'",
	"object-src 'none'",
	"form-action 'self'",
	"img-src 'self' data: blob: https:",
	"font-src 'self' data: https:",
	[
		"script-src 'self' 'unsafe-inline'",
		isDevelopment ? "'unsafe-eval'" : "",
		"https://www.googletagmanager.com",
		"https://www.clarity.ms",
		"https://scripts.clarity.ms",
	]
		.filter(Boolean)
		.join(" "),
	["style-src 'self' 'unsafe-inline'", "https://fonts.googleapis.com"].join(" "),
	[
		"connect-src 'self'",
		"https://www.google-analytics.com",
		"https://region1.google-analytics.com",
		"https://www.googletagmanager.com",
		"https://www.clarity.ms",
		"https://*.clarity.ms",
	].join(" "),
	"frame-src 'self'",
].join("; ");

const securityHeaders = [
	{
		key: "Content-Security-Policy",
		value: websiteContentSecurityPolicy,
	},
	{
		key: "Referrer-Policy",
		value: "strict-origin-when-cross-origin",
	},
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
	{
		key: "X-Frame-Options",
		value: "SAMEORIGIN",
	},
	{
		key: "Permissions-Policy",
		value: ["camera=()", "microphone=()", "geolocation=()", "interest-cohort=()"].join(", "),
	},
	{
		key: "Cross-Origin-Opener-Policy",
		value: "same-origin",
	},
	{
		key: "Strict-Transport-Security",
		value: "max-age=31536000; includeSubDomains; preload",
	},
];

const nextConfig: NextConfig = {
	output: "standalone",
	htmlLimitedBots: /.*/,
	async redirects() {
		return [
			{
				source: "/voice-agent",
				destination: "/ai-voice-agent",
				permanent: true,
			},
		];
	},
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: securityHeaders,
			},
		];
	},
};

export default nextConfig;
