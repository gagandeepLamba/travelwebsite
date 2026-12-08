import { NextResponse, type NextRequest } from "next/server";
import { themeTours } from "@/lib/constants/site";

/**
 * Content negotiation for agents: a page request that asks for Markdown
 * ("Accept: text/markdown") is served the Markdown version from /md/…;
 * everyone else gets the normal HTML page.
 */

const themePaths = new Set(themeTours.map((t) => t.href.slice(1)));
const simplePages = new Set(["packages", "faq", "contact"]);

function hasMarkdownVersion(pathname: string): boolean {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return true;
  if (parts.length === 1) return simplePages.has(parts[0]) || themePaths.has(parts[0]);
  if (parts.length === 2) return parts[0] === "packages" || themePaths.has(parts[0]);
  return false;
}

function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  // Honour q-values: Markdown must be asked for and not ranked below HTML.
  const q = (type: string) => {
    const entry = accept.split(",").map((s) => s.trim()).find((s) => s.toLowerCase().startsWith(type));
    if (!entry) return -1;
    const match = entry.match(/;\s*q=([\d.]+)/);
    return match ? Number(match[1]) : 1;
  };
  const md = q("text/markdown");
  return md > 0 && md >= q("text/html");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (wantsMarkdown(request.headers.get("accept")) && hasMarkdownVersion(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/md${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next internals, API routes, the Studio and any file
  // with an extension (images, robots.txt, llms.txt, sitemap.xml …).
  matcher: ["/((?!_next/|api/|md/|studio|.*[.][a-zA-Z0-9]+$).*)"],
};
