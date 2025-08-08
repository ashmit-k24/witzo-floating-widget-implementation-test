import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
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
};

export default nextConfig;
