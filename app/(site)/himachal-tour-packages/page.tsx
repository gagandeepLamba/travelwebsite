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
import { himachalSlugs } from "@/lib/data/packages/himachal";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Himachal Pradesh Tour Packages",
  description:
    "Every Himachal tour package in one place — Shimla, Manali, Dharamshala, Dalhousie, Kasol and the Spiti Valley, plus honeymoon and seasonal snow, apple-blossom and monsoon tours.",
  alternates: { canonical: "/himachal-tour-packages" },
};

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
        description="Shimla's colonial charm, Manali's valleys and the high-desert drama of Spiti — pick a duration below, from a quick Shimla break to the full Complete Himachal Tour."
        image="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Himalayan mountain range in Himachal Pradesh"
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
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
