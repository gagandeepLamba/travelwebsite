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
import { sikkimSlugs } from "@/lib/data/packages/sikkim";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Sikkim Tour Packages",
  description:
    "Every Sikkim tour package in one place — Gangtok, Pelling, North Sikkim's Lachen-Lachung-Yumthang circuit, the Old Silk Route, and Sikkim honeymoon tours.",
  alternates: { canonical: "/sikkim-tour-packages" },
};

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
        description="Gangtok's monasteries, Pelling's Kanchenjunga views and North Sikkim's high-altitude lakes — pick a duration below."
        image="https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Himalayan hill town in Sikkim"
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
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
