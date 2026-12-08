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
import { andamanLakshadweepSlugs } from "@/lib/data/packages/andaman-lakshadweep";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Andaman & Lakshadweep Packages",
  description:
    "Every Andaman and Lakshadweep island package in one place — Havelock, Neil Island, Kavaratti, Agatti and Bangaram, plus honeymoon, scuba diving and island-hopping cruise options.",
  alternates: { canonical: "/andaman-lakshadweep-packages" },
};

export default function AndamanLakshadweepPage() {
  const packages = andamanLakshadweepSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Andaman & Lakshadweep Packages", url: `${siteConfig.url}/andaman-lakshadweep-packages` },
        ])}
      />
      <PageBanner
        eyebrow="India's coral islands"
        title="Andaman & Lakshadweep Packages"
        description="Turquoise lagoons, coral reefs and uncrowded beaches — pick an island group and duration below."
        image="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Turquoise lagoon and white-sand beach"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Andaman & Lakshadweep Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["andaman-lakshadweep-packages"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
