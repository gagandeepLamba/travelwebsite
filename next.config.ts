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
  // RFC 8288 Link header: points agents at the plain-Markdown site summary
  // (llms.txt), the full catalogue and the sitemap from every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="describedby"; type="text/markdown"; title="llms.txt"',
              '</llms-full.txt>; rel="alternate"; type="text/markdown"; title="Full tour catalogue"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
            ].join(", "),
          },
        ],
      },
    ];
  },
  experimental: {
    // Run PostCSS/webpack loaders in worker threads instead of child processes
    // that talk to Turbopack over loopback TCP, which some build sandboxes block.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default nextConfig;
