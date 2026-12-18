import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { BlogListing } from "@/components/blog/blog-listing";

export const metadata: Metadata = withSocial({
  title: "India Travel Guides, Trip Costs & Itineraries",
  description:
    "Plan your India trip with seasonal guides, route comparisons and travel costs for Kerala, Goa, Rajasthan, Ladakh and Himalayan pilgrimages.",
  alternates: { canonical: "/blog" },
});

export default function BlogPage() {
  return <BlogListing />;
}
