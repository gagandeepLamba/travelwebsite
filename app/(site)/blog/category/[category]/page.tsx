import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog/blog-listing";
import { getAllCategories } from "@/lib/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";

// One blog category: /blog/category/{category}.
export async function generateStaticParams() {
  if (!isSanityConfigured) return [];
  const categories = await getAllCategories();
  return categories.map((c) => ({ category: c.slug }));
}

async function findCategory(slug: string) {
  if (!isSanityConfigured) return undefined;
  return (await getAllCategories()).find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = await findCategory(category);
  if (!cat) return {};
  return withSocial({
    title: `${cat.title}: Travel Guides & Stories`,
    description: `${cat.title} articles from our travel planners: itinerary ideas, destination guides and practical tips for travelling in India and abroad.`,
    alternates: { canonical: `/blog/category/${cat.slug}` },
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!(await findCategory(category))) notFound();
  return <BlogListing category={category} />;
}
