import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes a plain HTML/CSS/JS site to `out/`,
  // which Cloudflare Pages serves directly.
  output: "export",
  // Images are pre-optimized WebP files; the built-in optimizer needs a server.
  images: { unoptimized: true },
  turbopack: {
    // Pin the root: a lockfile in the parent folder otherwise confuses detection.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
