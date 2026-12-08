import { NextResponse } from "next/server";
import { tourPackages } from "@/lib/data/packages";
import { getPackageHref } from "@/lib/data/theme-registry";
import { siteConfig } from "@/lib/constants/site";

// Compact tour catalogue for the in-browser agent tools (WebMCP). Built at
// deploy time from the same data that renders the pages.
export const dynamic = "force-static";

export function GET() {
  const tours = tourPackages.map((p) => ({
    slug: p.slug,
    title: p.title,
    url: `${siteConfig.url}${getPackageHref(p.slug)}`,
    nights: p.duration.nights,
    days: p.duration.days,
    destinations: p.destinations,
    priceFromINR: p.price.amount,
    priceUnit: p.price.unit,
    bestSeason: p.bestSeason,
    summary: p.summary,
  }));
  return NextResponse.json({ currency: "INR", count: tours.length, tours });
}
