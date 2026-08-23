import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants/site";

// AI crawlers and agents (training + live browsing/search) that we
// deliberately keep open, in addition to the wildcard rule below — explicit
// allow rules remove any ambiguity for crawlers that check for themselves
// by name rather than relying on the default "*" rule.
const aiUserAgents = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/api/"],
      },
      ...aiUserAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/studio", "/api/"],
      })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
