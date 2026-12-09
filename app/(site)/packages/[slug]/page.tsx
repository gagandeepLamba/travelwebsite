import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageDetail } from "@/components/packages/package-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, touristTripSchema } from "@/lib/seo/schema";
import { withSocial } from "@/lib/seo/metadata";
import { packageMetaDescription, packageMetaTitle } from "@/lib/seo/package-seo";
import {
  getPackagesByCategory,
  getPackageBySlug,
  getRelatedPackages,
  tourPackages,
} from "@/lib/data/packages";
import { getThemeForSlug } from "@/lib/data/theme-registry";
import { packageCategories, siteConfig } from "@/lib/constants/site";
import { PackagesListing } from "@/components/packages/packages-listing";

// /packages/{category} (e.g. /packages/india-tours) lists one category; any
// other slug is a package. Category and package slugs never overlap.
const findCategory = (slug: string) => packageCategories.find((c) => c.slug === slug);

// Only packages with no dedicated theme hub live here. Themed packages are
// served exclusively at /{theme-path}/{slug} — every link in the app is
// generated via getPackageHref(), so this route never needs to redirect.
export function generateStaticParams() {
  return [
    ...packageCategories.map((c) => ({ slug: c.slug })),
    ...tourPackages.filter((pkg) => !getThemeForSlug(pkg.slug)).map((pkg) => ({ slug: pkg.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = findCategory(slug);
  if (category) {
    const count = getPackagesByCategory(category.slug).length;
    return withSocial({
      title: `${category.label.replace(/ Tours$/, " Tour")} Packages`,
      description: [category.description, `Compare ${count} packages with day-by-day plans and starting prices.`]
        .reduce((text, extra) => (`${text} ${extra}`.length <= 160 ? `${text} ${extra}` : text)),
      alternates: { canonical: `/packages/${category.slug}` },
    });
  }
  if (getThemeForSlug(slug)) return {};

  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};

  const title = packageMetaTitle(pkg);
  const description = packageMetaDescription(pkg);
  return withSocial({
    title,
    description,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: typeof title === "string" ? title : title.absolute,
      description,
      images: [{ url: pkg.heroImage.url, alt: pkg.heroImage.alt }],
    },
  });
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (category) return <PackagesListing category={category} />;
  if (getThemeForSlug(slug)) notFound();

  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  const related = getRelatedPackages(pkg);

  return (
    <div className="pb-16">
      <JsonLd data={touristTripSchema(pkg)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Packages", url: `${siteConfig.url}/packages` },
          { name: pkg.title, url: `${siteConfig.url}/packages/${pkg.slug}` },
        ])}
      />
      <PackageDetail pkg={pkg} related={related} />
    </div>
  );
}
