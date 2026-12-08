import { siteConfig } from "@/lib/constants/site";

// robots.txt as a plain route (instead of app/robots.ts) so it can carry the
// Content-Signal directive (contentsignals.org), which Next's typed robots
// file can't express.
export const dynamic = "force-static";

// How our content may be used: show it in search, use it to answer people's
// questions (AI input) and for AI training — the site is deliberately open
// to AI assistants, matching the explicit allow rules below.
const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

// AI crawlers and agents (training + live browsing/search) that we
// deliberately keep open, in addition to the wildcard rule — explicit allow
// rules remove any ambiguity for crawlers that look for their own name.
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

// A crawler obeys only the group that names it, so every group repeats the
// same rules and signal.
function group(userAgent: string): string {
  return [
    `User-Agent: ${userAgent}`,
    `Content-Signal: ${CONTENT_SIGNAL}`,
    "Allow: /",
    "Disallow: /studio",
    "Disallow: /api/",
    "Disallow: /md/",
  ].join("\n");
}

export function GET() {
  const body = [
    "# Content signals: https://contentsignals.org/",
    "",
    ["*", ...aiUserAgents].map(group).join("\n\n"),
    "",
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
