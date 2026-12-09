import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants/site";

/**
 * Gives a page its own Open Graph and X/Twitter title, description and URL.
 * Without this every page inherits the homepage's from the root layout, so a
 * shared link to any page would preview as the homepage. Values a page sets
 * itself (images, type, etc.) win; the og-image file convention still applies.
 */
export function withSocial(meta: Metadata): Metadata {
  const title =
    typeof meta.title === "string"
      ? meta.title
      : meta.title && typeof meta.title === "object" && "absolute" in meta.title
        ? meta.title.absolute
        : undefined;
  const description = meta.description ?? undefined;
  const canonical = meta.alternates?.canonical;
  const url = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.toString() : undefined;

  // A page that sets its own openGraph no longer inherits the app/opengraph-image
  // file, so point at it explicitly unless the page brings its own image.
  const ogImages = meta.openGraph?.images ?? [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name }];

  return {
    ...meta,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      title,
      description,
      url,
      ...meta.openGraph,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages,
      ...meta.twitter,
    },
  };
}
