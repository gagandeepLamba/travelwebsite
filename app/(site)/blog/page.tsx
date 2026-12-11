import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { BlogListing } from "@/components/blog/blog-listing";

export const metadata: Metadata = withSocial({
  title: "Travel Blog",
  description:
    "Practical travel guides, itinerary ideas and planning advice from our team for trips in India and abroad.",
  alternates: { canonical: "/blog" },
});

export default function BlogPage() {
  return <BlogListing />;
}
