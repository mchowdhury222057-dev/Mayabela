import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // All remote photography is served from Unsplash's CDN (see src/data/images.ts).
    // `search` is omitted on purpose: our Unsplash URLs carry crop/format query
    // parameters (new URL("…/**") would set search "" and reject them).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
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
