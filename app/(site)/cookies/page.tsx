import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageBanner } from "@/components/layout/page-banner";
import { LegalSection } from "@/components/layout/legal-section";
import { CookieSettingsLink } from "@/components/consent/cookie-settings-link";
import { siteConfig } from "@/lib/constants/site";
import { placePhoto } from "@/lib/data/package-images";

const banner = placePhoto("Munnar", 0);
const LAST_UPDATED = "9 December 2026";

export const metadata: Metadata = withSocial({
  title: "Cookie Policy",
  description: `Which cookies and similar storage ${siteConfig.name} uses, why, and how to change your choice.`,
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
});

const rows: { name: string; type: string; purpose: string; duration: string; category: string }[] = [
  {
    name: "pot_consent",
    type: "First-party cookie",
    purpose: "Remembers your cookie choice so we don't ask on every page.",
    duration: "12 months",
    category: "Strictly necessary",
  },
  {
    name: "pot-welcome-popup-seen",
    type: "Session storage",
    purpose: "Stops the enquiry popup from showing again during your visit.",
    duration: "Until you close the tab",
    category: "Strictly necessary",
  },
  {
    name: "pot-teaser-seen",
    type: "Session storage",
    purpose: "Stops POT's chat greeting from showing again during your visit.",
    duration: "Until you close the tab",
    category: "Strictly necessary",
  },
  {
    name: "pot-enquired",
    type: "Local storage",
    purpose: "Stops the enquiry popup once you've already sent us an enquiry.",
    duration: "Until you clear your browser data",
    category: "Strictly necessary",
  },
  {
    name: "_ga",
    type: "Cookie (Google Analytics)",
    purpose: "Tells visits apart so we can count visitors. Only set if you accept analytics.",
    duration: "2 years",
    category: "Analytics",
  },
  {
    name: "_ga_<container-id>",
    type: "Cookie (Google Analytics)",
    purpose: "Keeps track of your session for analytics. Only set if you accept analytics.",
    duration: "2 years",
    category: "Analytics",
  },
];

export default function CookiesPage() {
  return (
    <div className="pb-16">
      <PageBanner
        eyebrow="Legal"
        title="Cookie Policy"
        description="What we store in your browser, why, and how to change your mind."
        image={banner.url}
        imageAlt={banner.alt}
      />
      <Container className="mx-auto max-w-3xl pt-12 sm:pt-16">
        <p className="text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <LegalSection title="The short version">
            <p>
              We use a few strictly necessary items to make the site work and remember your choices. We use Google
              Analytics cookies <strong className="text-foreground">only if you say yes</strong>. We don&apos;t use
              advertising or cross-site tracking cookies, and we don&apos;t sell or share your data for advertising.
            </p>
            <p>
              Nothing optional runs until you choose. If your browser sends a Global Privacy Control signal, we treat
              it as &ldquo;reject&rdquo; automatically.
            </p>
          </LegalSection>

          <LegalSection title="Change your choice">
            <p>
              You can accept, reject or change analytics cookies at any time. Withdrawing consent is as easy as giving
              it, and when you withdraw we stop analytics straight away and delete its cookies.
            </p>
            <p className="font-medium text-primary">
              <CookieSettingsLink />
            </p>
            <p>
              You can also block or delete cookies in your browser settings. Blocking strictly necessary items may
              mean the site asks for your cookie choice again.
            </p>
          </LegalSection>

          <LegalSection title="What we use">
            <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-2 pr-3 font-semibold">Name</th>
                    <th className="py-2 pr-3 font-semibold">Category</th>
                    <th className="py-2 pr-3 font-semibold">Purpose</th>
                    <th className="py-2 pr-3 font-semibold">Type</th>
                    <th className="py-2 font-semibold">Kept for</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-b border-border align-top">
                      <td className="py-2 pr-3 font-mono text-[11px] text-foreground">{r.name}</td>
                      <td className="py-2 pr-3">{r.category}</td>
                      <td className="py-2 pr-3">{r.purpose}</td>
                      <td className="py-2 pr-3">{r.type}</td>
                      <td className="py-2">{r.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LegalSection>

          <LegalSection title="Google Analytics">
            <p>
              If you accept analytics, Google Analytics 4 receives details such as the pages you view, your browser
              and device type, and an approximate location derived from your IP address. Google does not store full IP
              addresses in Google Analytics 4. We have turned off Google signals and ad personalisation, so this data
              is not used for advertising. Google may process it outside your country, including in the United States.
              See{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                how Google uses data from sites that use its services
              </a>
              .
            </p>
          </LegalSection>

          <LegalSection title="Links to other sites">
            <p>
              When you tap a WhatsApp, Facebook, Instagram or other social link, you leave our site and that
              service&apos;s own cookie policy applies.
            </p>
          </LegalSection>

          <LegalSection title="Questions">
            <p>
              Read our{" "}
              <Link href="/privacy" className="text-primary underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              or email{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-primary underline underline-offset-2">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </LegalSection>
        </div>
      </Container>
    </div>
  );
}
