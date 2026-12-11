import type { PortableTextBlock } from "@portabletext/types";
import { localPosts } from "@/lib/data/blog-posts";
import { urlForImage } from "@/lib/sanity/image";
import {
  getAllCategories as getSanityCategories,
  getAllPosts as getSanityPosts,
  getPostBySlug as getSanityPost,
  type SanityPostSummary,
} from "@/lib/sanity/queries";
import { isSanityConfigured } from "@/sanity/env";

/**
 * The journal: posts written in the repo (lib/data/blog-posts.ts) merged with
 * any published in Sanity. Pages read posts only through this file, so the
 * blog works with or without the CMS connected.
 */

export interface BlogCategory {
  title: string;
  slug: string;
}

export interface BlogImage {
  url: string;
  alt: string;
}

export interface BlogPostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: BlogImage | null;
  categories: BlogCategory[];
  author: { name: string } | null;
  publishedAt: string;
  /** Set when the content was meaningfully revised after publishing. */
  updatedAt?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost extends BlogPostSummary {
  body: PortableTextBlock[];
  /** Short questions and answers shown under the article and marked up as FAQPage. */
  faqs?: BlogFaq[];
  /** Site paths (tour pages) this post supports; those pages link back to it. */
  relatedPages?: string[];
}

function fromSanity(post: SanityPostSummary): BlogPostSummary {
  const url = post.mainImage ? urlForImage(post.mainImage)?.width(1600).height(900).fit("crop").url() : undefined;
  return {
    id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    image: url ? { url, alt: post.mainImage?.alt ?? post.title } : null,
    categories: post.categories ?? [],
    author: post.author?.name ? { name: post.author.name } : null,
    publishedAt: post.publishedAt,
  };
}

function summary(post: BlogPost): BlogPostSummary {
  const { id, title, slug, excerpt, image, categories, author, publishedAt, updatedAt } = post;
  return { id, title, slug, excerpt, image, categories, author, publishedAt, updatedAt };
}

/** In-house guides written for a given tour page, newest first. */
export function guidesFor(path: string, limit = 3): BlogPostSummary[] {
  // Posts written mainly for this page (listed first in relatedPages) come first.
  const rank = (p: BlogPost) => p.relatedPages?.indexOf(path) ?? -1;
  return localPosts
    .filter((p) => rank(p) >= 0)
    .sort((a, b) => rank(a) - rank(b) || newestFirst(a, b))
    .slice(0, limit)
    .map(summary);
}

const newestFirst = (a: BlogPostSummary, b: BlogPostSummary) => b.publishedAt.localeCompare(a.publishedAt);

export async function getAllPosts(): Promise<BlogPostSummary[]> {
  const cms = isSanityConfigured ? (await getSanityPosts()).map(fromSanity) : [];
  const cmsSlugs = new Set(cms.map((p) => p.slug));
  // A CMS post with the same slug replaces the local one.
  const local = localPosts.filter((p) => !cmsSlugs.has(p.slug)).map(summary);
  return [...cms, ...local].sort(newestFirst);
}

export async function getLatestPosts(limit: number) {
  return (await getAllPosts()).slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (isSanityConfigured) {
    const post = await getSanityPost(slug);
    if (post) return { ...fromSanity(post), body: post.body ?? [] };
  }
  return localPosts.find((p) => p.slug === slug) ?? null;
}

export async function getAllCategories(): Promise<BlogCategory[]> {
  const seen = new Map<string, BlogCategory>();
  const cms = isSanityConfigured ? await getSanityCategories() : [];
  for (const c of [...cms, ...localPosts.flatMap((p) => p.categories)]) {
    if (!seen.has(c.slug)) seen.set(c.slug, c);
  }
  // Only list categories that have at least one post.
  const posts = await getAllPosts();
  return [...seen.values()].filter((c) => posts.some((p) => p.categories.some((pc) => pc.slug === c.slug)));
}

export async function getRelatedPosts(post: BlogPostSummary, limit: number) {
  const cats = new Set(post.categories.map((c) => c.slug));
  const others = (await getAllPosts()).filter((p) => p.slug !== post.slug);
  const shared = others.filter((p) => p.categories.some((c) => cats.has(c.slug)));
  return [...shared, ...others.filter((p) => !shared.includes(p))].slice(0, limit);
}
