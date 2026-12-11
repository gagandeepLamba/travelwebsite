import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { ThemeTourTabs } from "@/components/packages/theme-tour-tabs";
import { ThemeOverview } from "@/components/packages/theme-overview";
import { RelatedGuides } from "@/components/blog/related-guides";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/schema";
import { getPackageHref } from "@/lib/data/theme-registry";
import { getPackageBySlug } from "@/lib/data/packages";
import { jyotirlingaSlugs } from "@/lib/data/packages/jyotirlinga";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Kedarnath", 1);

export const metadata: Metadata = withSocial({
  title: "Jyotirlinga Yatra Packages",
  description:
    "Jyotirlinga yatra packages: Ujjain's Mahakaleshwar, state circuits in Madhya Pradesh, Maharashtra, Gujarat and the South, and the full 12 Jyotirlinga tour.",
  alternates: { canonical: "/jyotirlinga-yatra" },
});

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
        image={banner.url}
        imageAlt={banner.alt}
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
        <RelatedGuides path="/jyotirlinga-yatra" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
