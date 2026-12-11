import type { Metadata } from "next";
import Link from "next/link";
import { withSocial } from "@/lib/seo/metadata";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { ThemeOverview } from "@/components/packages/theme-overview";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { BestTimeFinder } from "@/components/yatra/best-time-finder";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { bestTime, monthRanges } from "@/lib/data/best-time";
import { placePhoto } from "@/lib/data/package-images";
import { siteConfig } from "@/lib/constants/site";

const path = "/best-time-to-visit";
const banner = placePhoto("Munnar", 1);

export const metadata: Metadata = withSocial({
  title: { absolute: "Best Time to Visit India: Month-by-Month by Destination" },
  description:
    "The best and worst months for Kashmir, Ladakh, Kerala, Rajasthan, Goa, Char Dham, Sikkim, Andaman and more, rated month by month by our travel planners.",
  alternates: { canonical: path },
});

export default function BestTimePage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Best time to visit", url: `${siteConfig.url}${path}` },
        ])}
      />
      <PageBanner
        eyebrow="Trip planner"
        title="Best time to visit"
        description="Pick a destination and see every month rated, from the best weeks to the ones we'd steer you away from."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-5xl">
          <BestTimeFinder destinations={bestTime} />

          <section className="mt-14">
            <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">All destinations at a glance</h2>
            <p className="mt-2 text-muted-foreground">
              Weather varies from year to year, so treat these as a guide. Tell us your dates and we&apos;ll check them
              for you.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[40rem] text-left text-sm">
                <thead className="bg-muted/60">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">Destination</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">Best months</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">Also good</th>
                    <th scope="col" className="px-4 py-3 font-semibold text-foreground">Avoid or closed</th>
                  </tr>
                </thead>
                <tbody>
                  {bestTime.map((d) => {
                    const avoid = [monthRanges(d.months, "avoid"), monthRanges(d.months, "closed") && `closed ${monthRanges(d.months, "closed")}`]
                      .filter(Boolean)
                      .join("; ");
                    return (
                      <tr key={d.slug} className="border-t border-border align-top">
                        <th scope="row" className="px-4 py-3 font-medium">
                          <Link href={d.href} className="text-primary underline-offset-2 hover:underline">{d.name}</Link>
                        </th>
                        <td className="px-4 py-3 text-foreground/90">{monthRanges(d.months, "best") || "None"}</td>
                        <td className="px-4 py-3 text-foreground/90">{monthRanges(d.months, "good") || "None"}</td>
                        <td className="px-4 py-3 text-foreground/90">{avoid || "None"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
        <ThemeOverview
          heading="Planning around the seasons"
          overview={[
            "India is big enough that somewhere is always in season. When the plains are hot in May and June, the Himalaya are at their best. When the mountains close for winter, Rajasthan, Kerala, Goa and the Andaman Islands are at their most comfortable.",
            "Festivals and school holidays matter as much as weather. Christmas and New Year, Diwali and the May–June holidays push up prices everywhere, so book early if your dates fall then.",
          ]}
          faqs={[
            { question: "What is the best time to visit India?", answer: "October to March suits most of India, including Rajasthan, Kerala, Goa and the Golden Triangle. For the Himalaya, including Ladakh, Char Dham and Sikkim, the best months are roughly May to June and September to October." },
            { question: "Where can I travel in India during the monsoon?", answer: "Ladakh is largely dry in July and August, and Kerala is a good monsoon choice for Ayurveda. The Valley of Flowers is at its best in the monsoon too." },
            { question: "Where should I go in India in December?", answer: "Rajasthan, Kerala, Goa, the Golden Triangle and the Andaman Islands are all in season. For snow, Kashmir and Himachal are the main choices." },
          ]}
        />
      </Container>
      <div className="mt-16">
        <CtaBanner />
      </div>
    </div>
  );
}
