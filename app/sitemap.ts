import { hasTestimonials } from "@/lib/data/testimonials";
import type { MetadataRoute } from "next";
import { packageCategories, siteConfig, themeTours } from "@/lib/constants/site";
import { tourPackages } from "@/lib/data/packages";
import { getPackageHref } from "@/lib/data/theme-registry";
import { getAllCategories, getAllPosts } from "@/lib/journal";
import { amarnathDates2027, charDhamDates2027 } from "@/lib/data/yatra-dates";

// Bump when package or guide content is edited, so crawlers re-fetch.
const CONTENT_UPDATED = new Date("2026-12-08");

// Next.js writes image URLs into <image:loc> without XML-escaping them, so a
// raw "&" (as in Unsplash query strings) makes the whole sitemap unparseable.
// Image entries must also be absolute URLs.
function sitemapImageUrl(src: string): string {
  const absolute = src.startsWith("/") ? `${siteConfig.url}${src}` : src;
  return absolute.replace(/&/g, "&amp;");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/packages`, changeFrequency: "weekly", priority: 0.9 },
    ...packageCategories.map((c) => ({
      url: `${siteConfig.url}/packages/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}/blog`, changeFrequency: "daily", priority: 0.8 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/hotel-booking`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/flight-booking`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/visa-assistance`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/custom-itineraries`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/ngo`, changeFrequency: "monthly", priority: 0.4 },
    ...(hasTestimonials
      ? [{ url: `${siteConfig.url}/testimonials`, changeFrequency: "monthly" as const, priority: 0.5 }]
      : []),
    { url: `${siteConfig.url}/faq`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/best-time-to-visit`, lastModified: new Date("2026-12-11"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/char-dham-opening-dates-2027`, lastModified: new Date(charDhamDates2027.lastUpdated), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/amarnath-yatra-2027-dates`, lastModified: new Date(amarnathDates2027.lastUpdated), changeFrequency: "weekly", priority: 0.7 },
  ];

  const themeRoutes: MetadataRoute.Sitemap = themeTours.map((tour) => ({
    url: `${siteConfig.url}${tour.href}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const packageRoutes: MetadataRoute.Sitemap = tourPackages.map((pkg) => ({
    url: `${siteConfig.url}${getPackageHref(pkg.slug)}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [sitemapImageUrl(pkg.heroImage.url)],
  }));

  const blogSlugs = await getAllPosts();
  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogCategories = await getAllCategories();
  const blogCategoryRoutes: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: `${siteConfig.url}/blog/category/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...themeRoutes, ...packageRoutes, ...blogRoutes, ...blogCategoryRoutes];
}
