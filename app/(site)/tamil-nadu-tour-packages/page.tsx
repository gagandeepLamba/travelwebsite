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
import { tamilNaduSlugs } from "@/lib/data/packages/tamil-nadu";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Tamil Nadu Tour Packages",
  description:
    "Every Tamil Nadu tour package in one place — Mahabalipuram, Pondicherry, the Chettinad and Chola temple circuit, Ooty's hills, and dedicated Tirupati darshan packages.",
  alternates: { canonical: "/tamil-nadu-tour-packages" },
};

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
        description="Shore temples, Chola-era heritage and Nilgiri hill stations — plus dedicated Tirupati darshan packages. Pick a duration below."
        image="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1920&q=80&auto=format&fit=crop"
        imageAlt="South Indian temple architecture"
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
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
