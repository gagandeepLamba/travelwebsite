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
import { goldenTriangleSlugs } from "@/lib/data/packages/golden-triangle";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Taj Mahal", 0);

export const metadata: Metadata = withSocial({
  title: "Golden Triangle Tour Packages",
  description:
    "Compare every Golden Triangle tour package. From a quick 3N/4D Delhi-Agra-Jaipur run to the 10N/11D grand circuit with Udaipur, Jodhpur and Jaisalmer.",
  alternates: { canonical: "/golden-triangle-tour" },
});

export default function GoldenTriangleTourPage() {
  const packages = goldenTriangleSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Golden Triangle Tour", url: `${siteConfig.url}/golden-triangle-tour` },
        ])}
      />
      <PageBanner
        eyebrow="India's classic circuit"
        title="Golden Triangle Tour Packages"
        description="Delhi, Agra and Jaipur, in as many days as you have: pick a duration below to see the full itinerary, or add on Ranthambore, Udaipur, Pushkar and more."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Golden Triangle Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["golden-triangle-tour"]} />
        <RelatedGuides path="/golden-triangle-tour" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
