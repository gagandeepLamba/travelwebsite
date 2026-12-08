import type { NextConfig } from "next";
import path from "node:path";

const isDev = process.env.NODE_ENV !== "production";

// Third-party origins the public site actually uses: Google Analytics (gtag)
// and image hosts. Next.js and gtag use inline scripts, so 'unsafe-inline' is
// needed for script-src; the rest of the policy still blocks framing, plugins,
// <base> hijacking, form posts to other sites and data exfiltration to
// unknown hosts.
const siteCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://i.pravatar.cc https://cdn.sanity.io https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com${isDev ? " ws: wss:" : ""}`,
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  // Force HTTPS for two years, including subdomains (eligible for preload).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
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
      { source: "/:path*", headers: securityHeaders },
      // The site (everything except the Sanity Studio, which loads its own
      // scripts and talks to *.sanity.io) gets a strict Content-Security-Policy.
      { source: "/((?!studio).*)", headers: [{ key: "Content-Security-Policy", value: siteCsp }] },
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
