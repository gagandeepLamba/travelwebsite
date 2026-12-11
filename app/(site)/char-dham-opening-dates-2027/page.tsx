import type { Metadata } from "next";
import Link from "next/link";
import { withSocial } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { ThemeOverview } from "@/components/packages/theme-overview";
import { RelatedGuides } from "@/components/blog/related-guides";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { YatraDatesTable } from "@/components/yatra/yatra-dates-table";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { charDhamDates2027 } from "@/lib/data/yatra-dates";
import { placePhoto } from "@/lib/data/package-images";
import { siteConfig } from "@/lib/constants/site";

const path = "/char-dham-opening-dates-2027";
const banner = placePhoto("Kedarnath", 2);

export const metadata: Metadata = withSocial({
  title: { absolute: "Char Dham Opening Dates 2027: Kedarnath, Badrinath & More" },
  description:
    "Kedarnath, Badrinath, Gangotri and Yamunotri opening dates for 2027, updated as each is announced, with when and how the dates are set and what to book now.",
  alternates: { canonical: path },
});

export default function CharDhamDatesPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Char Dham Yatra", url: `${siteConfig.url}/char-dham-yatra` },
          { name: "Opening dates 2027", url: `${siteConfig.url}${path}` },
        ])}
      />
      <PageBanner
        eyebrow="Char Dham Yatra 2027"
        title="Char Dham opening dates 2027"
        description="Kedarnath, Badrinath, Gangotri and Yamunotri: the 2027 kapat opening dates, updated as each one is announced."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl">
          <YatraDatesTable dates={charDhamDates2027} label="temple opening" />

          <div className="mt-10 space-y-4 leading-relaxed text-foreground/90">
            <h2 className="font-heading text-2xl font-semibold text-foreground">When will the dates be known?</h2>
            <p>
              The four temples follow a fixed order of announcements. Badrinath&apos;s date comes first, on Basant
              Panchami. Kedarnath&apos;s follows on Mahashivratri. Yamunotri and Gangotri open on Akshaya Tritiya,
              with the exact time confirmed in spring. By March 2027 all four should be known.
            </p>
            <h2 className="pt-4 font-heading text-2xl font-semibold text-foreground">What you can do now</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Fix your travel window and who is travelling. May and June are busiest; September and October are quieter.</li>
              <li>Plan for the compulsory Uttarakhand yatra registration, which opens in spring.</li>
              <li>If you want a Kedarnath helicopter, be ready for the official IRCTC booking release. See our <Link className="text-primary underline underline-offset-2" href="/blog/kedarnath-helicopter-booking-guide">helicopter booking guide</Link>.</li>
              <li>Book hotels early for May and June. Good rooms in Guptkashi, Barkot and Joshimath fill first.</li>
            </ul>
            <p>
              Ready to plan? Browse our <Link className="text-primary underline underline-offset-2" href="/char-dham-yatra">Char Dham Yatra packages</Link> or
              the shorter <Link className="text-primary underline underline-offset-2" href="/do-dham-yatra">Do Dham Yatra</Link> to Kedarnath and Badrinath.
            </p>
          </div>
        </div>
        <ThemeOverview
          heading="Char Dham dates: common questions"
          overview={[]}
          faqs={[
            { question: "When does Kedarnath open in 2027?", answer: "Kedarnath's opening date is announced on Mahashivratri at the Omkareshwar temple in Ukhimath. It usually opens in late April or May. We add the date to this page as soon as it's announced." },
            { question: "When does Badrinath open in 2027?", answer: "Badrinath's date is announced on Basant Panchami at the Narendra Nagar palace in Tehri, and the temple usually opens in late April or May." },
            { question: "When do Yamunotri and Gangotri open?", answer: "Both traditionally open on Akshaya Tritiya, which usually falls in late April or early May." },
            { question: "When do the Char Dham temples close for winter?", answer: "Usually between late October and mid-November. Kedarnath and Yamunotri close around Bhai Dooj, Gangotri around Diwali, and Badrinath a little later in November." },
          ]}
        />
        <RelatedGuides path={path} />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
