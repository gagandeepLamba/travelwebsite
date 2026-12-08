"use client";

import Script from "next/script";
import { useConsent } from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Google Analytics, loaded only after the visitor opts in to analytics
 * cookies. Before that no Google script is requested at all. Advertising
 * features (Google signals, ad personalisation) stay off even with consent.
 * If the visitor later withdraws consent, tracking stops at once and the
 * _ga cookies are deleted.
 */
export function GoogleAnalytics() {
  const allowed = useConsent()?.analytics === true;

  if (!GA_ID || !/^G-[A-Z0-9]+$/.test(GA_ID) || !allowed) return null;

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          window['ga-disable-${GA_ID}'] = false;
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            functionality_storage: 'granted',
            security_storage: 'granted'
          });
          gtag('js', new Date());
          gtag('config', '${GA_ID}', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
        `}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
