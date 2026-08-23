import type { MetadataRoute } from "next";
import { siteConfig, themeTours } from "@/lib/constants/site";
import { tourPackages } from "@/lib/data/packages";
import { getPackageHref } from "@/lib/data/theme-registry";
import { getAllPostSlugs } from "@/lib/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/packages`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteConfig.url}/blog`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/hotel-booking`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/flight-booking`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/visa-assistance`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/custom-itineraries`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/ngo`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteConfig.url}/testimonials`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/faq`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const themeRoutes: MetadataRoute.Sitemap = themeTours.map((tour) => ({
    url: `${siteConfig.url}${tour.href}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const packageRoutes: MetadataRoute.Sitemap = tourPackages.map((pkg) => ({
    url: `${siteConfig.url}${getPackageHref(pkg.slug)}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogSlugs = isSanityConfigured ? await getAllPostSlugs() : [];
  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...themeRoutes, ...packageRoutes, ...blogRoutes];
}
