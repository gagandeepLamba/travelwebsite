import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { ALL_PACKAGES_DESCRIPTION, PackagesListing } from "@/components/packages/packages-listing";

// One category's packages live at /packages/{category}.
export const metadata: Metadata = withSocial({
  title: "India & International Tour Packages | Prices",
  description: ALL_PACKAGES_DESCRIPTION,
  alternates: { canonical: "/packages" },
});

export default function PackagesPage() {
  return <PackagesListing />;
}
