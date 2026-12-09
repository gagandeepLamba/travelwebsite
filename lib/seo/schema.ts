import { siteConfig, themeTours } from "@/lib/constants/site";
import { getPackageHref } from "@/lib/data/theme-registry";
import type { FaqItem, TourPackage } from "@/lib/types";

/** Schema.org needs absolute URLs; local photos are stored as site paths. */
const absoluteUrl = (src: string) => (src.startsWith("/") ? `${siteConfig.url}${src}` : src);

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    // TravelAgency is a schema.org LocalBusiness; Organization is listed too
    // so any parser looking for the plain type finds the business node.
    "@type": ["TravelAgency", "Organization"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png`, width: 512, height: 512 },
    image: `${siteConfig.url}/opengraph-image`,
    description: siteConfig.description,
    foundingDate: String(siteConfig.founded),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    areaServed: ["IN", "NP", "BT"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: siteConfig.contact.whatsapp,
        description: "WhatsApp",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:30",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.line1,
      addressLocality: siteConfig.contact.address.city,
      addressRegion: siteConfig.contact.address.state,
      postalCode: siteConfig.contact.address.postalCode,
      addressCountry: "IN",
    },
    sameAs: Object.values(siteConfig.social),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tour packages",
      itemListElement: themeTours.map((theme) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: theme.label, url: `${siteConfig.url}${theme.href}`, serviceType: "Tour package" },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(items: Pick<FaqItem, "question" | "answer">[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

const touristTypes: Record<string, string> = {
  "india-tours": "Sightseeing and heritage travellers",
  "spiritual-tours": "Pilgrims and spiritual travellers",
  "yoga-retreats": "Yoga and wellness travellers",
  honeymoon: "Couples and honeymooners",
  "luxury-trains": "Luxury rail travellers",
  "international-tours": "International leisure travellers",
};

export function touristTripSchema(pkg: TourPackage) {
  const url = `${siteConfig.url}${getPackageHref(pkg.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: pkg.title,
    description: pkg.summary,
    url,
    image: [...new Set([pkg.heroImage.url, ...pkg.gallery.map((g) => g.url)])].map(absoluteUrl),
    touristType: touristTypes[pkg.category] ?? pkg.category,
    // TouristTrip.itinerary expects the places visited, in order.
    itinerary: {
      "@type": "ItemList",
      numberOfItems: pkg.destinations.length,
      itemListElement: pkg.destinations.map((place, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "TouristDestination", name: place },
      })),
    },
    subjectOf: {
      "@type": "CreativeWork",
      name: `${pkg.title} day-by-day itinerary`,
      text: pkg.itinerary.map((d) => `Day ${d.day}: ${d.title}. ${d.description}`).join(" "),
    },
    provider: { "@type": "TravelAgency", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
    offers: {
      "@type": "Offer",
      price: pkg.price.amount,
      priceCurrency: pkg.price.currency,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pkg.price.amount,
        priceCurrency: pkg.price.currency,
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: pkg.price.unit === "per couple" ? 2 : 1,
          unitText: pkg.price.unit,
        },
      },
      availability: "https://schema.org/InStock",
      url,
      seller: { "@id": `${siteConfig.url}/#organization` },
    },
    // No aggregateRating: only add one from genuine, verifiable reviews
    // (Google's review-snippet policy and BIS IS 19000:2022).
  };
}

/**
 * Homepage graph: the website, the page itself and the tours shown on it,
 * each as a TouristTrip with its starting-price Offer.
 */
export function homepageSchema(packages: TourPackage[]) {
  const site = siteConfig.url;
  const org = { "@id": `${site}/#organization` };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: site,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-IN",
        publisher: org,
      },
      {
        "@type": "WebPage",
        "@id": `${site}/#webpage`,
        url: site,
        name: `${siteConfig.name}: India tour packages, international holidays and yoga retreats`,
        isPartOf: { "@id": `${site}/#website` },
        about: org,
        inLanguage: "en-IN",
        mainEntity: { "@id": `${site}/#popular-tours` },
      },
      {
        "@type": "ItemList",
        "@id": `${site}/#popular-tours`,
        name: "Popular tour packages",
        numberOfItems: packages.length,
        itemListElement: packages.map((pkg, i) => {
          const url = `${site}${getPackageHref(pkg.slug)}`;
          return {
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TouristTrip",
              "@id": `${url}#trip`,
              name: pkg.title,
              url,
              image: absoluteUrl(pkg.heroImage.url),
              description: pkg.summary,
              provider: org,
              offers: {
                "@type": "Offer",
                price: pkg.price.amount,
                priceCurrency: pkg.price.currency,
                url,
                availability: "https://schema.org/InStock",
              },
            },
          };
        }),
      },
    ],
  };
}

/** Lists the packages on a theme page, so search and AI engines see the set. */
export function itemListSchema(name: string, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: item.url })),
  };
}

export function articleSchema(params: {
  title: string;
  description: string;
  slug: string;
  image?: string;
  publishedAt: string;
  updatedAt?: string;
  authorName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    image: params.image ? [params.image] : undefined,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt ?? params.publishedAt,
    // A named writer is a Person; with no byline the company is the author.
    author: params.authorName
      ? { "@type": "Person", name: params.authorName }
      : { "@type": "Organization", "@id": `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png`, width: 512, height: 512 },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${params.slug}`,
    },
  };
}
