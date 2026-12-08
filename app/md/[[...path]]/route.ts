import { siteConfig } from "@/lib/constants/site";
import { markdownFor, markdownPaths } from "@/lib/seo/markdown";

// Markdown versions of pages. Not linked anywhere: proxy.ts rewrites a page
// request here when the client sends "Accept: text/markdown".
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownPaths().map((path) => ({ path }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const body = markdownFor(path);
  if (body === undefined) return new Response("Not found\n", { status: 404 });
  const canonical = `${siteConfig.url}/${path.join("/")}`.replace(/\/$/, "") || siteConfig.url;
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${canonical}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
