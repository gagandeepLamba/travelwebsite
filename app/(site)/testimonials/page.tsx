import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { Reveal, StaggerGroup } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { notFound } from "next/navigation";
import { hasTestimonials, testimonials } from "@/lib/data/testimonials";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Munnar", 1);

export const metadata: Metadata = withSocial({
  title: "Traveller Testimonials",
  description: `Read what travellers say about booking with ${siteConfig.name} — real trips, real feedback.`,
  alternates: { canonical: "/testimonials" },
});

export default function TestimonialsPage() {
  if (!hasTestimonials) notFound();

  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Testimonials", url: `${siteConfig.url}/testimonials` },
        ])}
      />
      <PageBanner
        eyebrow="Traveller stories"
        title="In our travellers’ words"
        description="Every trip is different, but the feeling of coming home already planning the next one is something our travellers keep telling us about."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={Math.min(i * 0.05, 0.25)}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm shadow-black/5">
                <Quote className="size-7 text-primary/30" />
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground">{t.quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {t.location} · {t.packageTitle}
                    </p>
                  </div>
                  <div className="ml-auto flex shrink-0 items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`size-3.5 ${
                          idx < Math.round(t.rating) ? "fill-gold text-gold" : "text-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </StaggerGroup>
      </Container>

      <div className="mt-20">
        <CtaBanner />
      </div>
    </div>
  );
}
