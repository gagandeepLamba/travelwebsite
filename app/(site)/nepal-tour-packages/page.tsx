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
import { nepalSlugs } from "@/lib/data/packages/nepal";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Kathmandu", 0);

export const metadata: Metadata = withSocial({
  title: "Nepal Tour Packages",
  description:
    "Plan a Nepal trip to Kathmandu, Pokhara, Chitwan or Lumbini, with options for Muktinath and scenic flights. Compare the routes and trip lengths.",
  alternates: { canonical: "/nepal-tour-packages" },
});

export default function NepalTourPage() {
  const packages = nepalSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Nepal Tour Packages", url: `${siteConfig.url}/nepal-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Rooftop of the world"
        title="Nepal Tour Packages"
        description="Compare city stays and longer Nepal circuits through Kathmandu, Pokhara, Chitwan and Lumbini. Each package lists its stops and length."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Nepal Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["nepal-tour-packages"]} />
        <RelatedGuides path="/nepal-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
