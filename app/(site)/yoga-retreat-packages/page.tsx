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
import { yogaSlugs } from "@/lib/data/packages/yoga";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Rishikesh", 1);

export const metadata: Metadata = withSocial({
  title: "Yoga Retreat Packages",
  description:
    "Yoga and wellness retreats in Rishikesh, Goa, Kerala and Dharamshala, a certified 200-hour Yoga Teacher Training, and detox and women-only retreats.",
  alternates: { canonical: "/yoga-retreat-packages" },
});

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
        description="Riverside sessions in Rishikesh, beachside practice in Goa, Ayurveda in Kerala: pick a retreat below, from a weekend reset to the full 200-hour teacher training."
        image={banner.url}
        imageAlt={banner.alt}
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
        <RelatedGuides path="/yoga-retreat-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
