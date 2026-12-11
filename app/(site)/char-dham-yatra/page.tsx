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
import { charDhamSlugs } from "@/lib/data/packages/char-dham";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Kedarnath", 0);

export const metadata: Metadata = withSocial({
  title: "Char Dham Yatra Packages",
  description:
    "Every Char Dham Yatra package in one place. From Haridwar or Delhi, by road or helicopter, plus combinations with Rishikesh, Auli, Valley of Flowers and more.",
  alternates: { canonical: "/char-dham-yatra" },
});

export default function CharDhamYatraPage() {
  const packages = charDhamSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Char Dham Yatra", url: `${siteConfig.url}/char-dham-yatra` },
        ])}
      />
      <PageBanner
        eyebrow="Himalayan pilgrimage"
        title="Char Dham Yatra Packages"
        description="Yamunotri, Gangotri, Kedarnath and Badrinath: choose your starting city, pace and add-ons below."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Char Dham Yatra Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["char-dham-yatra"]} />
        <RelatedGuides path="/char-dham-yatra" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
