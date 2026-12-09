import { packageCategories, siteConfig } from "@/lib/constants/site";
import { getPackagesByCategory, tourPackages } from "@/lib/data/packages";
import { getPackageHref, getThemeForSlug, themeRegistry } from "@/lib/data/theme-registry";
import { themeContent } from "@/lib/data/theme-content";
import { faqs } from "@/lib/data/faqs";
import { buildLlmsTxt } from "@/lib/seo/llms";
import type { TourPackage } from "@/lib/types";

/**
 * Markdown versions of the main pages, served when an agent sends
 * "Accept: text/markdown" (see proxy.ts). Same data as the HTML pages, at a
 * fraction of the tokens.
 */

const site = siteConfig.url;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const footer = () =>
  `\n---\n${siteConfig.legalName} · ${siteConfig.contact.phone} · WhatsApp ${siteConfig.contact.whatsapp} · ${siteConfig.contact.email}\n`;

function tourLine(p: TourPackage): string {
  return `- [${p.title}](${site}${getPackageHref(p.slug)}): ${p.duration.nights}N/${p.duration.days}D, ${p.destinations.join(" → ")}. From ${inr(p.price.amount)} ${p.price.unit}.`;
}

function tourMarkdown(p: TourPackage): string {
  const out = [
    `# ${p.title}`,
    "",
    `> ${p.duration.nights} nights / ${p.duration.days} days · ${p.destinations.join(" → ")} · from ${inr(p.price.amount)} ${p.price.unit} · best season: ${p.bestSeason}`,
    "",
    p.summary,
    "",
    "## Highlights",
    ...p.highlights.map((h) => `- ${h}`),
    "",
    "## Day-by-day itinerary",
    ...p.itinerary.flatMap((d) => [`### Day ${d.day}: ${d.title}`, d.description, ""]),
    "## Included",
    ...p.inclusions.map((i) => `- ${i}`),
    "",
    "## Not included",
    ...p.exclusions.map((i) => `- ${i}`),
    "",
    `Prices are starting prices in Indian rupees; the final quote depends on dates, hotel category and group size. Page: ${site}${getPackageHref(p.slug)}`,
  ];
  return out.join("\n") + footer();
}

function themeMarkdown(path: string): string | undefined {
  const theme = themeRegistry.find((t) => t.path === path);
  if (!theme) return undefined;
  const content = themeContent[path];
  const tours = tourPackages.filter((p) => getThemeForSlug(p.slug)?.path === path);
  const out = [`# ${theme.label}`, ""];
  if (content) out.push(`## ${content.heading}`, "", ...content.overview.flatMap((p) => [p, ""]));
  out.push(`## Tours (${tours.length})`, ...tours.map(tourLine), "");
  if (content?.faqs.length) out.push("## Questions", "", ...content.faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]));
  return out.join("\n") + footer();
}

function packagesMarkdown(): string {
  const out = [`# All tour packages`, "", `${tourPackages.length} ready-made itineraries. We also plan fully custom trips: ${site}/custom-itineraries`, ""];
  for (const theme of themeRegistry) {
    const tours = tourPackages.filter((p) => getThemeForSlug(p.slug)?.path === theme.path);
    if (tours.length) out.push(`## ${theme.label}`, ...tours.map(tourLine), "");
  }
  const other = tourPackages.filter((p) => !getThemeForSlug(p.slug));
  if (other.length) out.push("## More tours", ...other.map(tourLine), "");
  return out.join("\n") + footer();
}

function categoryMarkdown(slug: string): string | undefined {
  const category = packageCategories.find((c) => c.slug === slug);
  if (!category) return undefined;
  const tours = getPackagesByCategory(category.slug);
  return [`# ${category.label}`, "", category.description, "", `## Tours (${tours.length})`, ...tours.map(tourLine), ""].join("\n") + footer();
}

function faqMarkdown(): string {
  return ["# Frequently asked questions", "", ...faqs.flatMap((f) => [`## ${f.question}`, f.answer, ""])].join("\n") + footer();
}

function contactMarkdown(): string {
  const c = siteConfig.contact;
  return [
    `# Contact ${siteConfig.name}`,
    "",
    `- Company: ${siteConfig.legalName}`,
    `- Phone: ${c.phone}`,
    `- WhatsApp: ${c.whatsapp}`,
    `- Email: ${c.email}`,
    `- Office: ${[c.address.line1, c.address.city, c.address.state, c.address.postalCode].filter(Boolean).join(", ")}`,
    `- Hours: ${siteConfig.hours}`,
    "",
    `Send a trip enquiry on ${site}/contact and a planner will call you back.`,
    "",
  ].join("\n");
}

/** Markdown for a site path ("/", "/faq", "/kerala-tour-packages/…"), or undefined. */
export function markdownFor(segments: string[]): string | undefined {
  const [first, second, ...rest] = segments;
  if (rest.length) return undefined;
  if (!first) return buildLlmsTxt();
  if (!second) {
    if (first === "packages") return packagesMarkdown();
    if (first === "faq") return faqMarkdown();
    if (first === "contact") return contactMarkdown();
    return themeMarkdown(first);
  }
  if (first === "packages") {
    const category = categoryMarkdown(second);
    if (category) return category;
  }
  const pkg = tourPackages.find((p) => p.slug === second);
  if (!pkg || getPackageHref(pkg.slug) !== `/${first}/${second}`) return undefined;
  return tourMarkdown(pkg);
}

/** Every path that has a Markdown version, as path segments. */
export function markdownPaths(): string[][] {
  return [
    [],
    ["packages"],
    ...packageCategories.map((c) => ["packages", c.slug]),
    ["faq"],
    ["contact"],
    ...themeRegistry.map((t) => [t.path]),
    ...tourPackages.map((p) => getPackageHref(p.slug).slice(1).split("/")),
  ];
}
