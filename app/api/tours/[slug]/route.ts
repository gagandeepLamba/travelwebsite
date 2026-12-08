import { NextResponse } from "next/server";
import { tourPackages } from "@/lib/data/packages";
import { getPackageHref } from "@/lib/data/theme-registry";
import { siteConfig } from "@/lib/constants/site";

// Full details of one tour for the in-browser agent tools (WebMCP).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return tourPackages.map((p) => ({ slug: p.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = tourPackages.find((t) => t.slug === slug);
  if (!p) return NextResponse.json({ error: "Tour not found" }, { status: 404 });
  return NextResponse.json({
    slug: p.slug,
    title: p.title,
    url: `${siteConfig.url}${getPackageHref(p.slug)}`,
    nights: p.duration.nights,
    days: p.duration.days,
    destinations: p.destinations,
    priceFromINR: p.price.amount,
    priceUnit: p.price.unit,
    priceNote: "Starting price; the final quote depends on dates, hotel category and group size.",
    bestSeason: p.bestSeason,
    summary: p.summary,
    highlights: p.highlights,
    itinerary: p.itinerary,
    inclusions: p.inclusions,
    exclusions: p.exclusions,
  });
}
