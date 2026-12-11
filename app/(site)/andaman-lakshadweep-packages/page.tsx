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
import { andamanLakshadweepSlugs } from "@/lib/data/packages/andaman-lakshadweep";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Lakshadweep", 0);

export const metadata: Metadata = withSocial({
  title: "Andaman & Lakshadweep Packages",
  description:
    "Compare island holidays in Andaman and Lakshadweep, from Havelock and Neil Island to Kavaratti and Agatti. Check each route, trip length and activities.",
  alternates: { canonical: "/andaman-lakshadweep-packages" },
});

export default function AndamanLakshadweepPage() {
  const packages = andamanLakshadweepSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Andaman & Lakshadweep Packages", url: `${siteConfig.url}/andaman-lakshadweep-packages` },
        ])}
      />
      <PageBanner
        eyebrow="India's coral islands"
        title="Andaman & Lakshadweep Packages"
        description="Compare Andaman and Lakshadweep trips by island stops, length and activities. Each package lists its route and what's included."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Andaman & Lakshadweep Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["andaman-lakshadweep-packages"]} />
        <RelatedGuides path="/andaman-lakshadweep-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
