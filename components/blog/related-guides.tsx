import { BlogCard } from "@/components/blog/blog-card";
import { Reveal } from "@/components/motion/reveal";
import { guidesFor } from "@/lib/journal";

/** "Read before you go": the journal guides written for this tour page. */
export function RelatedGuides({ path }: { path: string }) {
  const guides = guidesFor(path);
  if (guides.length === 0) return null;
  return (
    <section className="mt-14 sm:mt-20">
      <Reveal>
        <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
          Read before you go
        </h2>
        <p className="mt-2 text-muted-foreground">Planning guides from our team for this trip.</p>
      </Reveal>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
