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
import { keralaSlugs } from "@/lib/data/packages/kerala";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Alleppey", 0);

export const metadata: Metadata = withSocial({
  title: "Kerala Tour Packages",
  description:
    "Kerala tour packages for Munnar's tea gardens, Alleppey's backwaters, Thekkady's wildlife and Kovalam's beaches, plus a Kerala honeymoon tour.",
  alternates: { canonical: "/kerala-tour-packages" },
});

export default function KeralaTourPage() {
  const packages = keralaSlugs
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg) => pkg !== undefined);

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Kerala Tour Packages", url: `${siteConfig.url}/kerala-tour-packages` },
        ])}
      />
      <PageBanner
        eyebrow="God's Own Country"
        title="Kerala Tour Packages"
        description="Tea gardens, houseboats and beaches: pick a duration below, from a quick Munnar break to the full 10-day Kerala Highlights tour."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <JsonLd
          data={itemListSchema(
            "Kerala Tour Packages",
            packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
          )}
        />
        <ThemeTourTabs packages={packages} />
        <ThemeOverview {...themeContent["kerala-tour-packages"]} />
        <RelatedGuides path="/kerala-tour-packages" />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
