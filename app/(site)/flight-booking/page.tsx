import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { QuickInquiryForm } from "@/components/forms/quick-inquiry-form";
import Link from "next/link";
import { BadgePercent, Clock3, MessageCircle, Phone, Users } from "lucide-react";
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

const banner = placePhoto("Leh", 0);

export const metadata: Metadata = withSocial({
  title: "Domestic & International Flight Booking | Request a Quote",
  description: "Request a one-way or return flight quote. Compare domestic and international fares, baggage allowances, connections and change fees for your dates.",
  alternates: { canonical: "/flight-booking" },
});

const features = [
  {
    icon: BadgePercent,
    title: "Compare available fares",
    description: "We check flight options for your route, dates and preferences across available airlines.",
  },
  {
    icon: Clock3,
    title: "A reply within 3 hours",
    description: "Send us your route and travel dates. Our team will get back to you with available options.",
  },
  {
    icon: Phone,
    title: "Help choosing a flight",
    description: "We can help you compare fares, departure times and connections before you book.",
  },
  {
    icon: Users,
    title: "Flights for your group",
    description: "Fares and support for adults, children and infants, on domestic and international routes.",
  },
];

export default function FlightBookingPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Flight Booking", url: `${siteConfig.url}/flight-booking` },
        ])}
      />
      <PageBanner
        eyebrow="Flight booking"
        title="Domestic & International Flight Booking"
        description="Tell us where and when you want to fly. We'll check available options and usually send a quote within three hours."
        image={banner.url}
        imageAlt={banner.alt}
      />

      <Container className="pt-12 sm:pt-16">
        <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
          <section className="space-y-5 leading-relaxed text-muted-foreground">
            <h2 className="font-heading text-2xl font-semibold text-foreground">How to compare flight fares</h2>
            <p>For a one-way ticket, leave the return date blank. For a multi-city trip, list the remaining stops and dates in the notes. Include the ages of children and infants so we can check the right fares.</p>
            <p>Compare the total fare with checked baggage, seat selection and taxes. For connecting flights, check the layover, airport changes and whether you need to collect your bags between flights.</p>
            <p>If your plans might change, ask about date changes, fare differences and refund rules. Prices and seats can change until ticketing.</p>
            <Link className="font-semibold text-primary underline" href="/hotel-booking">Check hotel rates for your dates</Link>
          </section>
          <QuickInquiryForm service="flight" />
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
              Need help comparing flight options&rsquo;
            </h2>
            <p className="text-sm text-muted-foreground">
              Send your departure and arrival cities, travel dates and passenger count, and
              we&rsquo;ll take it from there.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" className="rounded-full" nativeButton={false} render={<Link href="#enquiry" />}>
                Get a fare quote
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

        <ThemeOverview {...themeContent["flight-booking"]} />
        <RelatedGuides path="/flight-booking" />
      </Container>
    </div>
  );
}
