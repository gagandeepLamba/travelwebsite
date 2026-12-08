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
import { goaSlugs } from "@/lib/data/packages/goa";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Goa Tour Packages",
  description:
    "Every Goa tour package in one place — North Goa, South Goa, Dudhsagar Falls, Gokarna and Hampi add-ons, honeymoon stays and seasonal Carnival, Christmas and monsoon specials.",
  alternates: { canonical: "/goa-tour-packages" },
};

export default function GoaTourPage() {
  const packages = goaSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Goa Tour Packages", url: `${siteConfig.url}/goa-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Sun, sand, sea"
        title="Goa Tour Packages"
        description="North Goa's beaches and nightlife, South Goa's quiet shores and heritage churches — pick a duration below, or add on Dudhsagar, Gokarna or Hampi."
        image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Palm-fringed beach in Goa"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Goa Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["goa-tour-packages"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
