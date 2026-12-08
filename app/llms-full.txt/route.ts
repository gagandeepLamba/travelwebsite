import { siteConfig, themeTours } from "@/lib/constants/site";
import { tourPackages } from "@/lib/data/packages";
import { getPackageHref, getThemeForSlug } from "@/lib/data/theme-registry";
import { themeContent } from "@/lib/data/theme-content";

// llms-full.txt: the complete catalogue as plain Markdown, for AI assistants
// that answer travel questions (ChatGPT, Claude, Perplexity, Gemini). Every
// fact here comes from the same data that renders the pages, so it never
// drifts out of date.

export const dynamic = "force-static";

function buildLlmsFullTxt(): string {
  const lines: string[] = [];
  lines.push(`# ${siteConfig.name} — complete tour catalogue`);
  lines.push("");
  lines.push(
    `> ${siteConfig.legalName}, a travel company in ${siteConfig.contact.address.city}, India. Prices are starting prices in Indian rupees (INR); the final quote depends on dates, hotel category and group size. Contact: ${siteConfig.contact.phone}, WhatsApp ${siteConfig.contact.whatsapp}, ${siteConfig.contact.email}.`
  );
  lines.push("");

  for (const tour of themeTours) {
    const key = tour.href.replace(/^\//, "");
    const content = themeContent[key];
    const packages = tourPackages.filter((p) => getThemeForSlug(p.slug)?.path === key);
    if (packages.length === 0) continue;

    lines.push(`## ${tour.label}`);
    lines.push(`Guide: ${siteConfig.url}${tour.href}`);
    if (content) {
      lines.push("");
      for (const paragraph of content.overview) lines.push(paragraph, "");
      for (const faq of content.faqs) lines.push(`Q: ${faq.question}`, `A: ${faq.answer}`, "");
    }

    for (const pkg of packages) {
      lines.push(`### ${pkg.title}`);
      lines.push(`- URL: ${siteConfig.url}${getPackageHref(pkg.slug)}`);
      lines.push(`- Duration: ${pkg.duration.nights} nights / ${pkg.duration.days} days`);
      lines.push(`- Route: ${pkg.destinations.join(" → ")}`);
      lines.push(`- Price: from ₹${pkg.price.amount.toLocaleString("en-IN")} ${pkg.price.unit}`);
      lines.push(`- Best time: ${pkg.bestSeason}`);
      lines.push(`- Includes: ${pkg.inclusions.join("; ")}`);
      lines.push(`- Excludes: ${pkg.exclusions.join("; ")}`);
      lines.push(`- Summary: ${pkg.summary}`);
      lines.push("- Itinerary:");
      for (const day of pkg.itinerary) lines.push(`  - Day ${day.day} — ${day.title}: ${day.description}`);
      lines.push("");
    }
  }
  return lines.join("\n");
}

export async function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
