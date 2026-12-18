import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { CategoryFilter } from "@/components/packages/category-filter";
import { PackageCard } from "@/components/packages/package-card";
import { Reveal, StaggerGroup } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo/schema";
import { getPackageHref } from "@/lib/data/theme-registry";
import { getPackagesByCategory } from "@/lib/data/packages";
import { packageCategories, siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

type Category = (typeof packageCategories)[number];

const banner = placePhoto("Jaipur", 1);

export const ALL_PACKAGES_DESCRIPTION =
  "Compare India and international tour packages by price, duration and route. Review hotel stays, transfers and inclusions, then request a personalised quote.";

/** The package grid shared by /packages and /packages/{category}. */
export function PackagesListing({ category }: { category?: Category }) {
  const packages = getPackagesByCategory(category?.slug);
  const crumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Packages", url: `${siteConfig.url}/packages` },
    ...(category ? [{ name: category.label, url: `${siteConfig.url}/packages/${category.slug}` }] : []),
  ];

  return (
    <div className="pb-16">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd
        data={itemListSchema(
          category ? `${category.label} packages` : "All tour packages",
          packages.map((p) => ({ name: p.title, url: `${siteConfig.url}${getPackageHref(p.slug)}` }))
        )}
      />
      <PageBanner
        eyebrow={category ? category.label : "All Packages"}
        title={category ? category.label : "Tour Packages"}
        description={
          category
            ? category.description
            : "Every itinerary here is a starting point: share your dates and interests and we'll tailor it just for you."
        }
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <div className="mt-8">
          <CategoryFilter active={category?.slug} />
        </div>

        {packages.length > 0 ? (
          <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.slug} delay={Math.min(i * 0.05, 0.3)}>
                <PackageCard pkg={pkg} priority={i < 3} />
              </Reveal>
            ))}
          </StaggerGroup>
        ) : (
          <p className="mt-12 text-center text-muted-foreground">
            No packages found in this category yet. Check back soon or ask us for a custom itinerary.
          </p>
        )}
      </Container>
    </div>
  );
}
