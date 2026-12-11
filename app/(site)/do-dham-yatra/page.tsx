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
import { doDhamSlugs } from "@/lib/data/packages/do-dham";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Badrinath", 0);

export const metadata: Metadata = withSocial({
  title: "Do Dham Yatra Packages",
  description:
    "Kedarnath and Badrinath Do Dham Yatra packages, from a quick 5N/6D circuit to trips adding Auli, Chopta, Valley of Flowers or Hemkund Sahib.",
  alternates: { canonical: "/do-dham-yatra" },
});

export default function DoDhamYatraPage() {
  const packages = doDhamSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Do Dham Yatra", url: `${siteConfig.url}/do-dham-yatra` },
        ])}
      />
      <PageBanner
        eyebrow="Kedarnath & Badrinath"
        title="Do Dham Yatra Packages"
        description="The two-shrine pilgrimage, Kedarnath and Badrinath, with routes from Haridwar or Delhi, and add-ons from Auli to Valley of Flowers."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Do Dham Yatra Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["do-dham-yatra"]} />
        <RelatedGuides path="/do-dham-yatra" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
