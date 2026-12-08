import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta";
import { WhatsAppButton } from "@/components/chat/whatsapp-button";
import { ChatWidget } from "@/components/chat/chat-widget";
import { WelcomePopup } from "@/components/forms/welcome-popup";
import { CookieConsent } from "@/components/consent/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { GoogleAnalytics } from "@/components/seo/google-analytics";
import { WebMcpTools } from "@/components/seo/webmcp-tools";
import { organizationSchema } from "@/lib/seo/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <JsonLd data={organizationSchema()} />
      <GoogleAnalytics />
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyMobileCta />
      <WhatsAppButton />
      <ChatWidget />
      <WelcomePopup />
      <BackToTop />
      <WebMcpTools />
      <CookieConsent />
      <Toaster theme="light" />
    </TooltipProvider>
  );
}
