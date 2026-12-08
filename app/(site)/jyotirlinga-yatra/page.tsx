import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { ThemeTourTabs } from "@/components/packages/theme-tour-tabs";
import { ThemeOverview } from "@/components/packages/theme-overview";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/schema";
import { getPackageHref } from "@/lib/data/theme-registry";
import { getPackageBySlug } from "@/lib/data/packages";
import { jyotirlingaSlugs } from "@/lib/data/packages/jyotirlinga";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Jyotirlinga Yatra Packages",
  description:
    "Every Jyotirlinga yatra package in one place — Ujjain's Mahakaleshwar, state-wise circuits across Madhya Pradesh, Maharashtra, Gujarat and South India, and the full 12 Jyotirlinga Yatra.",
  alternates: { canonical: "/jyotirlinga-yatra" },
};

export default function JyotirlingaYatraPage() {
  const packages = jyotirlingaSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Jyotirlinga Yatra", url: `${siteConfig.url}/jyotirlinga-yatra` },
        ])}
      />
      <PageBanner
        eyebrow="Twelve sacred shrines of Shiva"
        title="Jyotirlinga Yatra Packages"
        description="From a quick Mahakaleshwar darshan in Ujjain to the full 19-day circuit covering all twelve Jyotirlingas across India."
        image="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Sacred Shiva temple architecture"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Jyotirlinga Yatra Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["jyotirlinga-yatra"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
