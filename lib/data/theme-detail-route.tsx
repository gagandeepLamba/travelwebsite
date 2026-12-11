import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { PackageDetail } from "@/components/packages/package-detail";
import { RelatedGuides } from "@/components/blog/related-guides";
import { Container } from "@/components/layout/container";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, touristTripSchema } from "@/lib/seo/schema";
import { packageFaqs, packageMetaDescription, packageMetaTitle } from "@/lib/seo/package-seo";
import { getPackageBySlug, getRelatedPackages } from "@/lib/data/packages";
import { getThemeForSlug } from "@/lib/data/theme-registry";
import { siteConfig } from "@/lib/constants/site";

interface ThemeDetailRouteConfig {
  themePath: string;
  themeLabel: string;
  slugs: readonly string[];
}

// Some slugs are listed by more than one theme (e.g. Do Dham reuses two Char
// Dham packages). Only the theme that actually owns a slug (per the
// registry) gets a page for it here — every link in the app is generated
// via getPackageHref() so it already points at the owning theme's URL.
// A request for a slug this theme doesn't own is a dead link, not a
// redirect target, so it 404s.
export function createThemeDetailRoute({ themePath, themeLabel, slugs }: ThemeDetailRouteConfig) {
  const ownSlugs = slugs.filter((slug) => getThemeForSlug(slug)?.path === themePath);
  const ownSlugSet = new Set(ownSlugs);

  function generateStaticParams() {
    return ownSlugs.map((slug) => ({ slug }));
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ slug: string }>;
  }): Promise<Metadata> {
    const { slug } = await params;
    if (!ownSlugSet.has(slug)) return {};

    const pkg = getPackageBySlug(slug);
    if (!pkg) return {};

    const title = packageMetaTitle(pkg);
    const description = packageMetaDescription(pkg);
    return withSocial({
      title,
      description,
      alternates: { canonical: `/${themePath}/${pkg.slug}` },
      openGraph: {
        title: typeof title === "string" ? title : title.absolute,
        description,
        images: [{ url: pkg.heroImage.url, alt: pkg.heroImage.alt }],
      },
    });
  }

  async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    if (!ownSlugSet.has(slug)) notFound();

    const pkg = getPackageBySlug(slug);
    if (!pkg) notFound();

    const related = getRelatedPackages(pkg);

    return (
      <div className="pb-16">
        <JsonLd data={touristTripSchema(pkg)} />
        <JsonLd data={faqSchema(packageFaqs(pkg))} />
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: themeLabel, url: `${siteConfig.url}/${themePath}` },
            { name: pkg.title, url: `${siteConfig.url}/${themePath}/${pkg.slug}` },
          ])}
        />
        <PackageDetail pkg={pkg} related={related} />
        <Container>
          <RelatedGuides path={`/${themePath}`} />
        </Container>
      </div>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
