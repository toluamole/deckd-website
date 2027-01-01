import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files for Cloudflare. The images are already AVIF at the right sizes.
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
