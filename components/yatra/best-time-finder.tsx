"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MONTHS, type BestTimeDestination, type MonthRating } from "@/lib/data/best-time";

const ratingStyle: Record<MonthRating, string> = {
  best: "bg-primary text-primary-foreground border-primary",
  good: "bg-primary/15 text-foreground border-primary/30",
  avoid: "bg-muted text-muted-foreground border-border line-through decoration-1",
  closed: "bg-muted/40 text-muted-foreground border-dashed border-border",
};

const ratingLabel: Record<MonthRating, string> = {
  best: "Best",
  good: "Good",
  avoid: "Avoid",
  closed: "Closed",
};

/** Pick a destination, see every month rated. */
export function BestTimeFinder({ destinations }: { destinations: BestTimeDestination[] }) {
  const [slug, setSlug] = useState(destinations[0].slug);
  const d = destinations.find((x) => x.slug === slug) ?? destinations[0];

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-sm shadow-black/5 sm:p-8">
      <p id="finder-label" className="text-sm font-semibold uppercase tracking-wide text-primary">
        Choose a destination
      </p>
      <div role="radiogroup" aria-labelledby="finder-label" className="mt-3 flex flex-wrap gap-2">
        {destinations.map((x) => (
          <button
            key={x.slug}
            type="button"
            role="radio"
            aria-checked={x.slug === slug}
            onClick={() => setSlug(x.slug)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              x.slug === slug
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-foreground hover:border-primary/50"
            )}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-8">
        <h2 className="font-heading text-2xl font-semibold text-foreground">Best time to visit {d.name}</h2>
        <p className="mt-2 text-muted-foreground">{d.summary}</p>

        <ol className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {d.months.map((rating, i) => (
            <li
              key={MONTHS[i]}
              className={cn("flex flex-col items-center rounded-xl border px-1 py-3 text-center", ratingStyle[rating])}
            >
              <span className="text-sm font-semibold">{MONTHS[i]}</span>
              <span className="mt-0.5 text-[11px] no-underline">{ratingLabel[rating]}</span>
            </li>
          ))}
        </ol>

        <ul className="mt-6 space-y-2 text-sm">
          {d.notes.map((n) => (
            <li key={n.when} className="text-foreground/90">
              <span className="font-semibold text-foreground">{n.when}:</span> {n.text}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={d.href}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            See {d.name} packages <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary/50"
          >
            Ask us about your dates
          </Link>
        </div>
      </div>
    </div>
  );
}
