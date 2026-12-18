import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { QuickInquiryForm } from "@/components/forms/quick-inquiry-form";
import Link from "next/link";
import { BadgePercent, BedDouble, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { Button } from "@/components/ui/button";
import { Reveal, StaggerGroup } from "@/components/motion/reveal";
import { ThemeOverview } from "@/components/packages/theme-overview";
import { RelatedGuides } from "@/components/blog/related-guides";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { themeContent } from "@/lib/data/theme-content";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Udaipur", 0);

export const metadata: Metadata = withSocial({
  title: "Hotel Booking in India | Request a Quote",
  description: "Request hotel rates in India for your dates and group size. Compare room types, meal plans, taxes and cancellation terms before booking.",
  alternates: { canonical: "/hotel-booking" },
});

const features = [
  {
    icon: BadgePercent,
    title: "Options for your budget",
    description: "Tell us what you want to spend and we'll check which stays are available for your dates.",
  },
  {
    icon: Sparkles,
    title: "Seasonal offers",
    description: "Ask us about current offers for your destination and travel dates.",
  },
  {
    icon: ShieldCheck,
    title: "Help finding the right stay",
    description: "Share your preferred location, room type and facilities, and we'll look for suitable options.",
  },
  {
    icon: BedDouble,
    title: "5% off your second stay",
    description: "Ask the team about eligibility and terms for the repeat-booking discount.",
  },
];

export default function HotelBookingPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Hotel Booking", url: `${siteConfig.url}/hotel-booking` },
        ])}
      />
      <PageBanner
        eyebrow="Hotel booking"
        title="Hotel Booking in India"
        description="Share your destination, dates and room preferences. We'll check availability and send you options, usually within three hours."
        image={banner.url}
        imageAlt={banner.alt}
      />

      <Container className="pt-12 sm:pt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
          <section className="space-y-5 leading-relaxed text-muted-foreground">
            <h2 className="font-heading text-2xl font-semibold text-foreground">How to compare hotel rates</h2>
            <p>Tell us which neighbourhood or landmark you want to stay near. Include the number of adults and children per room, children&rsquo;s ages, and whether you need twin beds or an extra bed.</p>
            <p>Compare the total for the entire stay, including taxes, meals and extra beds. A room with breakfast may cost less overall than paying separately each morning.</p>
            <p>Check the cancellation deadline and the property&rsquo;s check-in time. If you arrive early or leave late, ask about availability and extra charges before confirming.</p>
            <Link className="font-semibold text-primary underline" href="/flight-booking">Compare flights for your trip</Link>
          </section>
          <QuickInquiryForm service="hotel" />
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Reveal key={feature.title}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </span>
                <h2 className="mt-4 font-heading text-base font-semibold text-foreground">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border bg-card p-8 text-center">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Need help finding a place to stay&rsquo;
            </h2>
            <p className="text-sm text-muted-foreground">
              Send your check-in and check-out dates, city and number of guests, and we&rsquo;ll
              take it from there.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" className="rounded-full" nativeButton={false} render={<Link href="#enquiry" />}>
                Get hotel rates
              </Button>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
              >
                <MessageCircle className="size-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <ThemeOverview {...themeContent["hotel-booking"]} />
        <RelatedGuides path="/hotel-booking" />
      </Container>
    </div>
  );
}
