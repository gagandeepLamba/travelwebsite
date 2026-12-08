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
import { kashmirSlugs } from "@/lib/data/packages/kashmir";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Kashmir Tour Packages",
  description:
    "Every Kashmir tour package in one place — Srinagar, Gulmarg, Pahalgam and Sonmarg in any combination, plus honeymoon, Leh Ladakh, Vaishno Devi and seasonal tulip, autumn and snow tours.",
  alternates: { canonical: "/kashmir-tour-packages" },
};

export default function KashmirTourPage() {
  const packages = kashmirSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Kashmir Tour Packages", url: `${siteConfig.url}/kashmir-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Paradise on Earth"
        title="Kashmir Tour Packages"
        description="Dal Lake houseboats, Gulmarg's gondola and Pahalgam's valleys — pick a duration below, from a quick Srinagar break to the full Kashmir-and-Ladakh circuit."
        image="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Snow-capped Himalayan peaks above Kashmir"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Kashmir Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["kashmir-tour-packages"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
