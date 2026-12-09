import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { BlogListing } from "@/components/blog/blog-listing";

export const metadata: Metadata = withSocial({
  title: "Travel Blog",
  description:
    "Guides, itineraries and inspiration for India tours, international getaways, yoga retreats and luxury train journeys.",
  alternates: { canonical: "/blog" },
});

export default function BlogPage() {
  return <BlogListing />;
}
