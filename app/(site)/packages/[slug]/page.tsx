import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PackageDetail } from "@/components/packages/package-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, touristTripSchema } from "@/lib/seo/schema";
import {
  getPackageBySlug,
  getRelatedPackages,
  tourPackages,
} from "@/lib/data/packages";
import { getThemeForSlug } from "@/lib/data/theme-registry";
import { siteConfig } from "@/lib/constants/site";

// Only packages with no dedicated theme hub live here. Themed packages are
// served exclusively at /{theme-path}/{slug} — every link in the app is
// generated via getPackageHref(), so this route never needs to redirect.
export function generateStaticParams() {
  return tourPackages
    .filter((pkg) => !getThemeForSlug(pkg.slug))
    .map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (getThemeForSlug(slug)) return {};

  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};

  return {
    title: pkg.title,
    description: pkg.summary,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: pkg.title,
      description: pkg.summary,
      images: [{ url: pkg.heroImage.url, width: 1200, height: 800, alt: pkg.heroImage.alt }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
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
