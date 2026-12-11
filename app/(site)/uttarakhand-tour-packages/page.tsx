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
import { uttarakhandSlugs } from "@/lib/data/packages/uttarakhand";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Auli", 0);

export const metadata: Metadata = withSocial({
  title: "Uttarakhand Tour Packages",
  description:
    "Uttarakhand tour packages for Nainital, Mussoorie, Rishikesh, Jim Corbett, Auli, Chopta and Valley of Flowers, plus honeymoon and snow-season trips.",
  alternates: { canonical: "/uttarakhand-tour-packages" },
});

export default function UttarakhandTourPage() {
  const packages = uttarakhandSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Uttarakhand Tour Packages", url: `${siteConfig.url}/uttarakhand-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="Devbhoomi: land of the gods"
        title="Uttarakhand Tour Packages"
        description="Lake towns, riverside temples and Himalayan meadows: pick a duration below, from a quick Nainital break to the full Grand Uttarakhand Tour."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Uttarakhand Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["uttarakhand-tour-packages"]} />
        <RelatedGuides path="/uttarakhand-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
