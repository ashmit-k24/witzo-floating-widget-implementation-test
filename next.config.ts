import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV !== "production";
const backendApiEndpoint = process.env.BACKEND_V1_API_ENDPOINT?.trim() || "";
const backendOrigin = backendApiEndpoint.replace(/\/api(?:\/v\d+)?\/?$/i, "").replace(/\/+$/, "");
const widgetPreviewOrigin = backendOrigin || (isDevelopment ? "http://localhost:3008" : "");

const scriptSrcParts = [
	"script-src 'self' 'unsafe-inline'",
	isDevelopment ? "'unsafe-eval'" : "",
	"https://www.googletagmanager.com",
	"https://www.clarity.ms",
	"https://scripts.clarity.ms",
	"https://cdn.paddle.com",
	"https://sandbox-cdn.paddle.com",
	"https://vercel.live",
	isDevelopment ? widgetPreviewOrigin : "",
].filter(Boolean);

const connectSrcParts = [
	"connect-src 'self'",
	"https://www.google-analytics.com",
	"https://region1.google-analytics.com",
	"https://www.googletagmanager.com",
	"https://www.clarity.ms",
	"https://*.clarity.ms",
	"https://cdn.paddle.com",
	"https://sandbox-cdn.paddle.com",
	"https://*.paddle.com",
	"https://unpkg.com",
	"https://cdn.jsdelivr.net",
	"https://vercel.live",
	isDevelopment ? widgetPreviewOrigin : "",
].filter(Boolean);

const frameSrcParts = [
	"frame-src 'self'",
	"https://cdn.paddle.com",
	"https://sandbox-cdn.paddle.com",
	"https://*.paddle.com",
].filter(Boolean);

const workerSrcParts = ["worker-src 'self' blob:"].filter(Boolean);

const websiteContentSecurityPolicy = [
	"default-src 'self'",
	"base-uri 'self'",
	"frame-ancestors 'self' https://*.paddle.com",
	"object-src 'none'",
	"form-action 'self'",
	["img-src 'self' data: blob: https:", isDevelopment ? widgetPreviewOrigin : ""].filter(Boolean).join(" "),
	"font-src 'self' data: https:",
	scriptSrcParts.join(" "),
	[
		"style-src 'self' 'unsafe-inline'",
		"https://fonts.googleapis.com",
		"https://cdn.paddle.com",
		"https://sandbox-cdn.paddle.com",
	].join(" "),
	connectSrcParts.join(" "),
	frameSrcParts.join(" "),
	workerSrcParts.join(" "),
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
		key: "Permissions-Policy",
		value: ["camera=()", "microphone=()", "geolocation=()", "interest-cohort=()"].join(", "),
	},
	{
		key: "Cross-Origin-Opener-Policy",
		value: "same-origin-allow-popups",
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
