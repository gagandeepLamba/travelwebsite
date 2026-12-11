import type { Metadata } from "next";
import { withSocial } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/blog/blog-listing";
import { getAllCategories } from "@/lib/journal";

// One blog category: /blog/category/{category}.
export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((c) => ({ category: c.slug }));
}

async function findCategory(slug: string) {
  return (await getAllCategories()).find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = await findCategory(category);
  if (!cat) return {};
  return withSocial({
    title: `${cat.title}: Travel Guides & Stories`,
    description: `Read our ${cat.title.toLowerCase()} guides for practical route ideas, destination details and advice for planning a trip in India or abroad.`,
    alternates: { canonical: `/blog/category/${cat.slug}` },
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!(await findCategory(category))) notFound();
  return <BlogListing category={category} />;
}
