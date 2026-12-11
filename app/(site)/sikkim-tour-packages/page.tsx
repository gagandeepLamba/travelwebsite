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
import { sikkimSlugs } from "@/lib/data/packages/sikkim";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Gangtok", 0);

export const metadata: Metadata = withSocial({
  title: "Sikkim Tour Packages",
  description:
    "Every Sikkim tour package in one place: Gangtok, Pelling, North Sikkim's Lachen-Lachung-Yumthang circuit, the Old Silk Route, and Sikkim honeymoon tours.",
  alternates: { canonical: "/sikkim-tour-packages" },
});

export default function SikkimTourPage() {
  const packages = sikkimSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Sikkim Tour Packages", url: `${siteConfig.url}/sikkim-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Land of the thunder dragon's neighbour"
        title="Sikkim Tour Packages"
        description="Gangtok's monasteries, Pelling's Kanchenjunga views and North Sikkim's high-altitude lakes: pick a duration below."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Sikkim Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["sikkim-tour-packages"]} />
        <RelatedGuides path="/sikkim-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
