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
import { rajasthanSlugs } from "@/lib/data/packages/rajasthan";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Jaisalmer", 0);

export const metadata: Metadata = withSocial({
  title: "Rajasthan Tour Packages",
  description:
    "Compare short Jaipur breaks, desert routes through Jaisalmer and Bikaner, and longer Rajasthan circuits. Check the itinerary and travel time for each trip.",
  alternates: { canonical: "/rajasthan-tour-packages" },
});

export default function RajasthanTourPage() {
  const packages = rajasthanSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Rajasthan Tour Packages", url: `${siteConfig.url}/rajasthan-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Land of Kings"
        title="Rajasthan Tour Packages"
        description="Choose a short Jaipur stay, a desert route through Jaisalmer, or a longer Rajasthan circuit. Each package shows its stops and number of days."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Rajasthan Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["rajasthan-tour-packages"]} />
        <RelatedGuides path="/rajasthan-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
