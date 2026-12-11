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
import { kashmirSlugs } from "@/lib/data/packages/kashmir";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Srinagar", 0);

export const metadata: Metadata = withSocial({
  title: "Kashmir Tour Packages",
  description:
    "Kashmir tour packages for Srinagar, Gulmarg, Pahalgam and Sonmarg, with honeymoon, Ladakh and Vaishno Devi add-ons and tulip, autumn and snow tours.",
  alternates: { canonical: "/kashmir-tour-packages" },
});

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
        eyebrow="Srinagar · Gulmarg · Pahalgam"
        title="Kashmir Tour Packages"
        description="Dal Lake houseboats, Gulmarg's gondola and Pahalgam's valleys: pick a duration below, from a quick Srinagar break to the full Kashmir-and-Ladakh circuit."
        image={banner.url}
        imageAlt={banner.alt}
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
        <RelatedGuides path="/kashmir-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
