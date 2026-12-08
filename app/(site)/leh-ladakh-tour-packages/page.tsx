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
import { lehLadakhSlugs } from "@/lib/data/packages/leh-ladakh";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Leh Ladakh Tour Packages",
  description:
    "Every Leh Ladakh tour package in one place — Nubra Valley, Pangong Lake, Turtuk, Hanle and Tso Moriri in any combination, plus honeymoon and family-friendly options.",
  alternates: { canonical: "/leh-ladakh-tour-packages" },
};

export default function LehLadakhTourPage() {
  const packages = lehLadakhSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Leh Ladakh Tour Packages", url: `${siteConfig.url}/leh-ladakh-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="High-altitude desert"
        title="Leh Ladakh Tour Packages"
        description="Moon-like landscapes, high mountain passes and impossibly blue lakes — pick a duration below, from a quick 5-day taster to the full Ultimate Ladakh Expedition."
        image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Mountain lake and peaks in Ladakh"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Leh Ladakh Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["leh-ladakh-tour-packages"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
