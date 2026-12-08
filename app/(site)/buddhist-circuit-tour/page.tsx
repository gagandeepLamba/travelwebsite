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
import { buddhistCircuitSlugs } from "@/lib/data/packages/buddhist-circuit";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Buddhist Circuit Tour Packages",
  description:
    "Every Buddhist Circuit package in one place — Bodh Gaya, Rajgir, Nalanda, Sarnath and Kushinagar, plus cross-border extensions to Lumbini and combinations with the Taj Mahal.",
  alternates: { canonical: "/buddhist-circuit-tour" },
};

export default function BuddhistCircuitTourPage() {
  const packages = buddhistCircuitSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Buddhist Circuit Tour", url: `${siteConfig.url}/buddhist-circuit-tour` },
        ])}
      />
      <PageBanner
        eyebrow="In the footsteps of the Buddha"
        title="Buddhist Circuit Tour Packages"
        description="Enlightenment at Bodh Gaya, the first sermon at Sarnath, and Buddha's final resting place at Kushinagar — pick a duration below, or extend to Lumbini and the Taj Mahal."
        image="https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Ancient Indian heritage architecture on the Buddhist circuit"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Buddhist Circuit Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["buddhist-circuit-tour"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
