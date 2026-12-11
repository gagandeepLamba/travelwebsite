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
import { amarnathDates2027 } from "@/lib/data/yatra-dates";
import { placePhoto } from "@/lib/data/package-images";
import { siteConfig } from "@/lib/constants/site";

const path = "/amarnath-yatra-2027-dates";
const banner = placePhoto("Pahalgam", 1);

export const metadata: Metadata = withSocial({
  title: { absolute: "Amarnath Yatra 2027 Dates, Registration & Health Certificate" },
  description:
    "Amarnath Yatra 2027 start and end dates, updated as the Shrine Board announces them, plus when registration opens and how the health certificate works.",
  alternates: { canonical: path },
});

export default function AmarnathDatesPage() {
  return (
    <div className="pb-16">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Kashmir Tour Packages", url: `${siteConfig.url}/kashmir-tour-packages` },
          { name: "Amarnath Yatra 2027 dates", url: `${siteConfig.url}${path}` },
        ])}
      />
      <PageBanner
        eyebrow="Amarnath Yatra 2027"
        title="Amarnath Yatra 2027 dates"
        description="Start and end dates, registration and the health certificate, updated as the Shrine Board announces them."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl">
          <YatraDatesTable dates={amarnathDates2027} label="" />

          <div className="mt-10 space-y-4 leading-relaxed text-foreground/90">
            <h2 className="font-heading text-2xl font-semibold text-foreground">Registration and the health certificate</h2>
            <p>
              Every pilgrim must register in advance with the Shri Amarnathji Shrine Board, and registration needs a
              Compulsory Health Certificate from an authorised doctor or hospital. Registration usually opens in spring,
              shortly after the dates are announced. The Shrine Board also sets age and health limits each year, so
              check the 2027 rules before booking anything.
            </p>
            <h2 className="pt-4 font-heading text-2xl font-semibold text-foreground">What you can do now</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>Decide between the shorter, steeper Baltal route and the longer, traditional Pahalgam route.</li>
              <li>Start walking regularly. The cave is close to 3,900 metres and fitness makes a real difference.</li>
              <li>Speak to your doctor early about any heart, lung or blood pressure conditions.</li>
            </ul>
            <p>
              Read our full <Link className="text-primary underline underline-offset-2" href="/blog/amarnath-yatra-2027-guide">Amarnath Yatra 2027 guide</Link>, or
              see our <Link className="text-primary underline underline-offset-2" href="/kashmir-tour-packages">Kashmir tour packages</Link> to combine the yatra with Srinagar, Pahalgam or Gulmarg.
            </p>
          </div>
        </div>
        <ThemeOverview
          heading="Amarnath Yatra dates: common questions"
          overview={[]}
          faqs={[
            { question: "When does the Amarnath Yatra 2027 start?", answer: "The Shri Amarnathji Shrine Board announces the dates, usually in spring. The yatra normally begins in late June or early July. We update this page as soon as the dates are announced." },
            { question: "When does the Amarnath Yatra end?", answer: "It traditionally ends on Shravan Purnima, the day of Raksha Bandhan, in August." },
            { question: "When does Amarnath registration open?", answer: "Usually in spring, shortly after the dates are announced. You need a Compulsory Health Certificate from an authorised doctor to register." },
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
