import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-sized and compressed to AVIF in /public/img, so the Vercel
  // Image Optimization service is not used (no quota, no extra storage).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
