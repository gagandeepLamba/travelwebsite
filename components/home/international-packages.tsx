import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { PackageCard } from "@/components/packages/package-card";
import { Reveal, StaggerGroup } from "@/components/motion/reveal";
import { getPackagesByCategory } from "@/lib/data/packages";

export function InternationalPackages() {
  const packages = getPackagesByCategory("international-tours").slice(0, 4);

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Beyond borders
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-foreground sm:text-4xl">
              International packages
            </h2>
          </div>
          <Button
            variant="outline"
            className="rounded-full"
            nativeButton={false}
            render={<Link href="/packages?category=international-tours" />}
          >
            View all packages <ArrowRight className="size-4" />
          </Button>
        </Reveal>

        <StaggerGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.slug} delay={Math.min(i * 0.05, 0.2)}>
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
