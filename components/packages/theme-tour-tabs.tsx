"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, LayoutGrid, List, MapPin, Star } from "lucide-react";
import { PackageCard } from "@/components/packages/package-card";
import { cn } from "@/lib/utils";
import { getPackageHref } from "@/lib/data/theme-registry";
import type { TourPackage } from "@/lib/types";

export function ThemeTourTabs({ packages }: { packages: TourPackage[] }) {
  const [view, setView] = useState<"grid" | "list">("grid");

  if (packages.length === 0) return null;

  const lowest = packages.reduce((a, b) => a.price.amount <= b.price.amount ? a : b);
  const days = packages.map((pkg) => pkg.duration.days);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
            Compare package prices and itineraries
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{packages.length} packages from &#8377;{lowest.price.amount.toLocaleString("en-IN")} {lowest.price.unit} &middot; {Math.min(...days) === Math.max(...days) ? days[0] : Math.min(...days) + " to " + Math.max(...days)} {Math.max(...days) === 1 ? "day" : "days"}</p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-border p-1">
          <button
            type="button"
            onClick={() => setView("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
              view === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <LayoutGrid className="size-4" /> Grid
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
              view === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="size-4" /> List
          </button>
        </div>
      </div>

      {view === "grid" ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {packages.map((pkg) => (
            <ThemeTourListRow key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}

function ThemeTourListRow({ pkg }: { pkg: TourPackage }) {
  return (
    <Link
      href={getPackageHref(pkg.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm shadow-black/5 transition-shadow hover:shadow-lg hover:shadow-black/10 sm:flex-row"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-square sm:w-56">
        <Image
          src={pkg.heroImage.url}
          alt={pkg.heroImage.alt}
          fill
          sizes="(min-width: 640px) 224px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary">
          {pkg.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" /> {pkg.duration.nights}N / {pkg.duration.days}D
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-4" /> {pkg.destinations.join(" · ")}
          </span>
          {pkg.rating != null && (
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-gold text-gold" /> {pkg.rating.toFixed(1)} ({pkg.reviewCount})
            </span>
          )}
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{pkg.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <div>
            <p className="text-[11px] text-muted-foreground">Starting from</p>
            <p className="font-heading text-lg font-semibold text-foreground">
              ₹{pkg.price.amount.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-muted-foreground"> /{pkg.price.unit}</span>
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            View details <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
