import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { ALL_PACKAGES_DESCRIPTION, PackagesListing } from "@/components/packages/packages-listing";

// One category's packages live at /packages/{category}.
export const metadata: Metadata = withSocial({
  title: "All Tour Packages",
  description: ALL_PACKAGES_DESCRIPTION,
  alternates: { canonical: "/packages" },
});

export default function PackagesPage() {
  return <PackagesListing />;
}
