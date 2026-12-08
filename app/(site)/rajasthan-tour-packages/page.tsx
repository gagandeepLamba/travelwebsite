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
import { rajasthanSlugs } from "@/lib/data/packages/rajasthan";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Rajasthan Tour Packages",
  description:
    "Every Rajasthan tour package in one place — quick Jaipur breaks, desert circuits through Jaisalmer and Bikaner, and the full Grand Rajasthan Tour.",
  alternates: { canonical: "/rajasthan-tour-packages" },
};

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
        description="Forts, palaces and desert dunes — from a quick Jaipur weekend to the full 12-day Grand Rajasthan circuit. Pick a duration below."
        image="https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Hawa Mahal, the Palace of Winds, Jaipur"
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
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
