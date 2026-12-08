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
import { yogaSlugs } from "@/lib/data/packages/yoga";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Yoga Retreat Packages",
  description:
    "Every yoga and wellness retreat in one place — Rishikesh, Goa, Kerala and Dharamshala, plus a certified 200-hour Yoga Teacher Training and specialty detox, corporate and women-only retreats.",
  alternates: { canonical: "/yoga-retreat-packages" },
};

export default function YogaRetreatPage() {
  const packages = yogaSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Yoga Retreat Packages", url: `${siteConfig.url}/yoga-retreat-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Yoga capital of the world"
        title="Yoga Retreat Packages"
        description="Riverside sessions in Rishikesh, beachside practice in Goa, Ayurveda in Kerala — pick a retreat below, from a weekend reset to the full 200-hour teacher training."
        image="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80&auto=format&fit=crop"
        imageAlt="Yoga session overlooking the Ganga in Rishikesh"
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Yoga Retreat Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["yoga-retreat-packages"]} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
