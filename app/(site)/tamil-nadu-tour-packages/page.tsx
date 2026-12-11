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
import { tamilNaduSlugs } from "@/lib/data/packages/tamil-nadu";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Thanjavur", 0);

export const metadata: Metadata = withSocial({
  title: "Tamil Nadu Tour Packages",
  description:
    "Compare Tamil Nadu routes through Mahabalipuram, Pondicherry, temple towns and Ooty, including dedicated Tirupati trips. Review the stops and trip length.",
  alternates: { canonical: "/tamil-nadu-tour-packages" },
});

export default function TamilNaduTourPage() {
  const packages = tamilNaduSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Tamil Nadu Tour Packages", url: `${siteConfig.url}/tamil-nadu-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Temples, coast & hills"
        title="Tamil Nadu Tour Packages"
        description="Plan a temple, coast or hill-station trip in Tamil Nadu, or choose a dedicated Tirupati itinerary. Each package shows its route and length."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Tamil Nadu Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["tamil-nadu-tour-packages"]} />
        <RelatedGuides path="/tamil-nadu-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
