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
import { himachalSlugs } from "@/lib/data/packages/himachal";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Manali", 0);

export const metadata: Metadata = withSocial({
  title: "Himachal Pradesh Tour Packages",
  description:
    "Himachal tour packages for Shimla, Manali, Dharamshala, Dalhousie, Kasol and Spiti Valley, plus honeymoon, snow and apple-blossom season trips.",
  alternates: { canonical: "/himachal-tour-packages" },
});

export default function HimachalTourPage() {
  const packages = himachalSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Himachal Tour Packages", url: `${siteConfig.url}/himachal-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Land of snow"
        title="Himachal Pradesh Tour Packages"
        description="Shimla's colonial charm, Manali's valleys and the high-desert drama of Spiti: pick a duration below, from a quick Shimla break to the full Complete Himachal Tour."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Himachal Pradesh Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["himachal-tour-packages"]} />
        <RelatedGuides path="/himachal-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
