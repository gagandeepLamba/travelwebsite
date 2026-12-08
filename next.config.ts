import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the tracing root to this project — without it, Next.js can mis-detect
  // the workspace root if a stray lockfile exists higher up the filesystem.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    // Local originals are full resolution; visitors get resized AVIF/WebP.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pravatar.cc" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  experimental: {
    // Run PostCSS/webpack loaders in worker threads instead of child processes
    // that talk to Turbopack over loopback TCP, which some build sandboxes block.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
