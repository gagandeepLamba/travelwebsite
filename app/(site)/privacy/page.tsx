import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { LegalSection } from "@/components/layout/legal-section";
import { CookieSettingsLink } from "@/components/consent/cookie-settings-link";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Nainital", 0);
const LAST_UPDATED = "9 December 2026";

export const metadata: Metadata = withSocial({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information, and your rights.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
});

const email = siteConfig.contact.email;
const Mail = () => (
  <a href={`mailto:${email}`} className="text-primary underline underline-offset-2">
    {email}
  </a>
);

export default function PrivacyPage() {
  return (
    <div className="pb-16">
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we collect, use and protect your personal information, and the rights you have over it."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="mx-auto max-w-3xl pt-12 sm:pt-16">
        <p className="text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <LegalSection title="Who we are">
            <p>
              {siteConfig.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs this website and is responsible for
              your personal data (the &ldquo;data controller&rdquo; or &ldquo;data fiduciary&rdquo;). Our address is{" "}
              {siteConfig.contact.address.full}. For anything about your data, including the requests below, email{" "}
              <Mail />. This address also reaches our grievance officer under India&apos;s Digital Personal Data
              Protection Act, 2023.
            </p>
          </LegalSection>

          <LegalSection title="What we collect">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-foreground">What you send us:</strong> when you use an enquiry form, the trip
                planner, the custom itinerary builder, our chat assistant POT or the newsletter sign-up, we collect
                what you enter. That is usually your name, email, phone or WhatsApp number, destination, travel dates,
                number of travellers, budget and any message.
              </li>
              <li>
                <strong className="text-foreground">Booking details:</strong> if you book with us, the details needed
                to arrange the trip, such as traveller names, ages, and passport or ID details where a hotel, airline,
                visa or permit requires them.
              </li>
              <li>
                <strong className="text-foreground">Technical data:</strong> your IP address and browser details
                reach our hosting provider when you load a page. We use them to deliver the site and to block spam
                and abuse, for example by limiting how often a form can be sent.
              </li>
              <li>
                <strong className="text-foreground">Analytics, only with your consent:</strong> see our{" "}
                <Link href="/cookies" className="text-primary underline underline-offset-2">
                  Cookie Policy
                </Link>
                .
              </li>
            </ul>
            <p>We don&apos;t ask for sensitive data (such as health or religious beliefs) through this website.</p>
          </LegalSection>

          <LegalSection title="Why we use it, and our legal basis">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-foreground">To answer your enquiry and plan or book your trip.</strong> You
                asked us to, so this is a step before or part of a contract with you (GDPR art. 6(1)(b)), and the
                purpose you gave your data for (DPDP Act s. 7).
              </li>
              <li>
                <strong className="text-foreground">To send travel updates</strong>, only if you subscribed. This is
                based on your consent, which you can withdraw anytime with the unsubscribe link or by emailing us.
              </li>
              <li>
                <strong className="text-foreground">To keep the site secure</strong> and stop spam and fraud. This is
                our legitimate interest in protecting our service and our visitors.
              </li>
              <li>
                <strong className="text-foreground">To understand how the site is used</strong> with Google
                Analytics, only if you accept analytics cookies.
              </li>
              <li>
                <strong className="text-foreground">To meet legal duties</strong>, such as keeping booking and tax
                records.
              </li>
            </ul>
            <p>We don&apos;t use your data for automated decisions that have legal or similarly significant effects on you.</p>
          </LegalSection>

          <LegalSection title="Who we share it with">
            <p>We never sell your personal data, and we don&apos;t share it for cross-site advertising. We share it only with:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong className="text-foreground">Travel suppliers</strong> you&apos;ve asked us to book, such as
                hotels, airlines, rail operators, drivers, guides, and visa or permit offices.
              </li>
              <li>
                <strong className="text-foreground">Service providers who act on our instructions:</strong> Vercel
                (website hosting), Hostinger (email delivery and mailboxes), Google (Analytics, only with your
                consent) and Sanity (our blog content system, which holds no visitor data).
              </li>
              <li>
                <strong className="text-foreground">WhatsApp</strong>, only if you choose to message us there.
              </li>
              <li>
                <strong className="text-foreground">Authorities</strong>, if the law requires it.
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="International transfers">
            <p>
              We are based in India, and some of our service providers process data in other countries, including
              the United States and the European Union. Where your data leaves the UK, the EU or another country with
              transfer rules, we rely on safeguards such as the European Commission&apos;s Standard Contractual
              Clauses (and the UK addendum), or on the transfer being necessary to arrange the trip you asked for.
            </p>
          </LegalSection>

          <LegalSection title="How long we keep it">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Enquiries that don&apos;t become a booking: up to 24 months after our last contact, then deleted.</li>
              <li>Booking records: as long as Indian tax and company law requires us to keep them.</li>
              <li>Newsletter email: until you unsubscribe.</li>
              <li>Analytics data: up to 14 months in Google Analytics.</li>
            </ul>
          </LegalSection>

          <LegalSection id="your-rights" title="Your rights">
            <p>Wherever you live, you can ask us to:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>tell you what data we hold about you and give you a copy;</li>
              <li>correct or complete it;</li>
              <li>delete it;</li>
              <li>stop or limit using it, or object to how we use it;</li>
              <li>send it to you or another company in a common format;</li>
              <li>withdraw any consent you gave. This doesn&apos;t affect what we did before.</li>
            </ul>
            <p>
              Email <Mail /> and we&apos;ll reply within one month (45 days for California requests). We may need to
              confirm who you are first. We won&apos;t treat you differently for using your rights.
            </p>
            <p>
              <strong className="text-foreground">Europe and UK:</strong> you can also complain to your local data
              protection authority, such as the UK Information Commissioner&apos;s Office.
            </p>
            <p>
              <strong className="text-foreground">India:</strong> you can nominate someone to exercise your rights
              if you die or can&apos;t act. If we don&apos;t resolve a grievance, you can complain to the Data
              Protection Board of India.
            </p>
            <p>
              <strong className="text-foreground">California and other US states:</strong> you have the right to
              know, delete and correct your data, and to opt out of its sale or sharing. We don&apos;t sell or share
              personal information, and we honour Global Privacy Control signals.
            </p>
            <p>
              <strong className="text-foreground">Brazil (LGPD) and elsewhere:</strong> the rights above apply, and
              you can complain to your national authority.
            </p>
          </LegalSection>

          <LegalSection title="Cookies">
            <p>
              We use only strictly necessary storage unless you accept analytics. Details are in our{" "}
              <Link href="/cookies" className="text-primary underline underline-offset-2">
                Cookie Policy
              </Link>
              . You can change your choice anytime: <span className="font-medium text-primary"><CookieSettingsLink /></span>
            </p>
          </LegalSection>

          <LegalSection title="Security">
            <p>
              The site runs only over encrypted HTTPS, our forms are protected against spam and abuse, and only staff
              who need your details to plan your trip can see them. No method is completely secure. If a breach puts
              your data at risk, we&apos;ll tell you and the relevant authorities as the law requires.
            </p>
          </LegalSection>

          <LegalSection title="Payments">
            <p>
              Payments are processed through a secure, PCI-compliant gateway. We never store your full card details,
              and we will never ask you to transfer money to a personal bank account.
            </p>
          </LegalSection>

          <LegalSection title="Children">
            <p>
              This site is meant for adults. We don&apos;t knowingly collect data from anyone under 18 without a
              parent or guardian&apos;s consent. Family bookings are made by an adult on the children&apos;s behalf.
              If you think a child has sent us their details, email <Mail /> and we&apos;ll delete them.
            </p>
          </LegalSection>

          <LegalSection title="Changes to this policy">
            <p>
              If we change this policy, we&apos;ll update the date at the top. If a change affects what you&apos;ve
              agreed to, we&apos;ll ask again.
            </p>
          </LegalSection>
        </div>
      </Container>
    </div>
  );
}
