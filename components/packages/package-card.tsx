"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";
import type { TourPackage } from "@/lib/types";
import { packageCategories } from "@/lib/constants/site";
import { getPackageHref } from "@/lib/data/theme-registry";

export function PackageCard({ pkg, priority = false }: { pkg: TourPackage; priority?: boolean }) {
  const category = packageCategories.find((c) => c.slug === pkg.category);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={getPackageHref(pkg.slug)}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm shadow-black/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/15"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={pkg.heroImage.url}
            alt={pkg.heroImage.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />

          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            {category && (
              <span className="rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
                {category.label}
              </span>
            )}
            {pkg.featured && (
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-semibold text-gold-foreground shadow-sm">
                <Sparkles className="size-3" />
                Bestseller
              </span>
            )}
          </div>

          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Clock className="size-3.5" />
              {pkg.duration.nights}N / {pkg.duration.days}D
            </span>
            {pkg.rating != null && (
              <span className="flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm">
                <Star className="size-3.5 fill-gold text-gold" />
                {pkg.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-4">
          <h3 className="font-heading text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
            {pkg.title}
          </h3>

          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{pkg.destinations.join(" · ")}</span>
          </p>

          {pkg.reviewCount != null && (
            <p className="text-xs text-muted-foreground">{pkg.reviewCount} reviews</p>
          )}

          <div className="mt-auto flex items-end justify-between border-t border-border/70 pt-3">
            <div>
              <p className="text-[11px] text-muted-foreground">Starting from</p>
              <p className="font-heading text-lg font-semibold text-primary">
                ₹{pkg.price.amount.toLocaleString("en-IN")}
                <span className="text-xs font-normal text-muted-foreground"> /{pkg.price.unit}</span>
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              View details
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
