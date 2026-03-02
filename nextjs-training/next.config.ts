import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [{ hostname: "matgiam.github.io" }],
	},
};

export default nextConfig;
