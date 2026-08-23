import type { TourPackage, TourImage, ItineraryDay } from "@/lib/types";
import type { PackageCategorySlug } from "@/lib/constants/site";

export function img(id: string, alt: string, w = 1600): TourImage {
  return { url: `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`, alt };
}

const ARRIVAL_TEMPLATES: ((city: string) => string)[] = [
  (city) => `On arrival in ${city}, you'll be met and transferred to your hotel; the rest of the day is free to settle in.`,
  (city) => `Fly or drive into ${city}, where our representative greets you and takes you straight to your hotel for check-in.`,
  (city) => `Arrive into ${city} and transfer to your hotel — evening free at leisure to rest after the journey.`,
  (city) => `Your trip begins with arrival in ${city}: check in, freshen up, and ease into the trip with a relaxed first evening.`,
  (city) => `Touch down in ${city} and settle in at your hotel. No sightseeing planned today — just arrive and unwind.`,
];

const SIGHTSEEING_TEMPLATES: ((stop: string) => string)[] = [
  (stop) => `Spend the day exploring ${stop} — its landmark sights, local markets and signature viewpoints.`,
  (stop) => `Full day in and around ${stop}, covering the highlights at an easy pace with a local guide.`,
  (stop) => `Discover ${stop} today, from its best-known landmarks to a few quieter local favourites.`,
  (stop) => `Today is dedicated to ${stop} — sightseeing, local flavours and time to explore at your own pace.`,
  (stop) => `A full day given over to ${stop}: guided visits in the morning, free time to wander in the afternoon.`,
  (stop) => `Take in ${stop} at leisure today, pausing for photographs at the spots it's best known for.`,
];

const TRANSIT_TEMPLATES: ((from: string, to: string) => string)[] = [
  (from, to) => `Drive from ${from} to ${to}, stopping en route for photo breaks, before checking in and exploring ${to}.`,
  (from, to) => `Leave ${from} for ${to} this morning; check in and spend the rest of the day taking in ${to}'s highlights.`,
  (from, to) => `Scenic drive onward from ${from} to ${to}, arriving in time for an afternoon of sightseeing.`,
  (from, to) => `Depart ${from} after breakfast and head for ${to}, with the afternoon free to explore on arrival.`,
];

const LEISURE_TEMPLATES: ((city: string) => string)[] = [
  (city) => `A free day in ${city} — relax, shop, or add on an optional local excursion.`,
  (city) => `Leisure day at ${city}; unwind or explore further on your own before continuing.`,
  (city) => `Take it slow today in ${city}, kept free for rest or an optional add-on experience.`,
  (city) => `Nothing planned today in ${city} — a good day to catch up on rest or explore off the beaten path.`,
];

const DEPARTURE_TEMPLATES: ((city: string) => string)[] = [
  (city) => `Transfer to the ${city} airport/railway station for your onward journey — trip ends with memories to keep.`,
  (city) => `After breakfast, check out and transfer for your departure from ${city}.`,
  (city) => `Free until your transfer time, then drop-off at ${city} for the journey home.`,
  (city) => `Morning at leisure before your transfer out of ${city} marks the end of the trip.`,
];

function pick<T>(templates: T[], seed: number): T {
  return templates[((seed % templates.length) + templates.length) % templates.length];
}

function chunk<T>(items: T[], parts: number): T[][] {
  const result: T[][] = Array.from({ length: parts }, () => []);
  items.forEach((item, i) => {
    result[i % parts].push(item);
  });
  return result.filter((g) => g.length > 0);
}

/**
 * Builds a plausible day-by-day plan from an ordered list of route stops.
 * `seed` rotates the phrasing templates so packages sharing a theme don't
 * all read with identical sentence structure.
 */
export function buildItinerary(route: string[], days: number, seed = 0): ItineraryDay[] {
  const stops = route.filter(Boolean);
  const first = stops[0] ?? "your destination";
  const last = stops[stops.length - 1] ?? first;
  const loopsBack = stops.length > 1 && last === first;
  const middleStops = loopsBack ? stops.slice(1, -1) : stops.slice(1);

  const lines: { title: string; description: string }[] = [];

  if (days <= 1) {
    lines.push({
      title: `${first} Day Trip`,
      description: `A full day covering ${stops.join(", ")}, with drop-back by evening.`,
    });
    return lines.map((l, i) => ({ day: i + 1, ...l }));
  }

  lines.push({ title: `Arrive ${first}`, description: pick(ARRIVAL_TEMPLATES, seed)(first) });

  const middleDays = days - 2;
  if (middleStops.length === 0) {
    for (let i = 0; i < middleDays; i++) {
      lines.push({
        title: `${first} Sightseeing`,
        description: pick(SIGHTSEEING_TEMPLATES, seed + i + 1)(first),
      });
    }
  } else if (middleDays > 0 && middleStops.length <= middleDays) {
    let prev = first;
    middleStops.forEach((stop, i) => {
      lines.push({
        title: stop,
        description: pick(TRANSIT_TEMPLATES, seed + i)(prev, stop),
      });
      prev = stop;
    });
    const extra = middleDays - middleStops.length;
    for (let i = 0; i < extra; i++) {
      lines.push({
        title: `Leisure Day in ${last}`,
        description: pick(LEISURE_TEMPLATES, seed + i)(last),
      });
    }
  } else if (middleDays > 0) {
    const groups = chunk(middleStops, middleDays);
    let prev = first;
    groups.forEach((group, i) => {
      const to = group[group.length - 1];
      lines.push({
        title: group.join(" & "),
        description:
          group.length > 1
            ? `Travel via ${group.join(", then ")}, with sightseeing at each stop along the way.`
            : pick(TRANSIT_TEMPLATES, seed + i)(prev, to),
      });
      prev = to;
    });
  }

  lines.push({
    title: "Departure",
    description: loopsBack
      ? `Drive back to ${first} and transfer for your onward journey.`
      : pick(DEPARTURE_TEMPLATES, seed + middleDays)(last),
  });

  return lines.slice(0, days).map((l, i) => ({ day: i + 1, ...l }));
}

const HIGHLIGHT_VERBS = [
  "Explore",
  "Discover",
  "Visit",
  "Wander through",
  "Soak in the sights of",
  "Experience",
  "Take in",
];

export function autoHighlights(route: string[], seed = 0, extra: string[] = []): string[] {
  const uniqueStops = Array.from(new Set(route.filter(Boolean)));
  const picks = uniqueStops
    .slice(0, 4)
    .map((stop, i) => `${HIGHLIGHT_VERBS[(seed + i) % HIGHLIGHT_VERBS.length]} ${stop}`);
  return [...picks, ...extra].slice(0, 5);
}

const SUMMARY_TEMPLATES: ((title: string, route: string[], days: number, flavor: string) => string)[] = [
  (title, route, days, flavor) =>
    `A ${days}-day ${flavor} through ${route.join(", ")}, handled end to end with comfortable stays and a private vehicle throughout.`,
  (title, route, days, flavor) =>
    `${title} takes you across ${route.join(", ")} over ${days} days — a well-paced ${flavor} with room to breathe.`,
  (title, route, days, flavor) =>
    `${days} days, ${route.length} stops: ${route.join(" → ")}. A comfortable ${flavor} built around ${route[0]}.`,
  (title, route, days, flavor) =>
    `Cover ${route.join(", ")} on this ${days}-day ${flavor}, with local guides and all the logistics handled for you.`,
];

export function autoSummary(title: string, route: string[], days: number, flavor: string, seed = 0): string {
  return pick(SUMMARY_TEMPLATES, seed)(title, route, days, flavor);
}

export function estimatePrice(nights: number, perNightRate: number, base = 3000): number {
  const raw = base + nights * perNightRate;
  return Math.max(1, Math.round(raw / 1000)) * 1000 - 1;
}

export function varyRating(seed: number): number {
  const values = [4.6, 4.7, 4.7, 4.8, 4.8, 4.9];
  return values[seed % values.length];
}

export function varyReviewCount(seed: number, featured = false): number {
  const base = featured ? 180 : 40;
  return base + ((seed * 37) % 160);
}

interface PackageInput {
  slug: string;
  title: string;
  category: PackageCategorySlug;
  nights: number;
  days: number;
  route: string[];
  destinations?: string[];
  price: number;
  unit?: "per person" | "per couple";
  summary?: string;
  flavor: string;
  highlights?: string[];
  heroImageId: string;
  heroAlt: string;
  gallery?: { id: string; alt: string }[];
  inclusions: string[];
  exclusions: string[];
  bestSeason: string;
  featured?: boolean;
  seed?: number;
}

export function buildPackage(input: PackageInput): TourPackage {
  const seed = input.seed ?? 0;
  return {
    slug: input.slug,
    title: input.title,
    category: input.category,
    duration: { nights: input.nights, days: input.days },
    destinations: input.destinations ?? Array.from(new Set(input.route.filter(Boolean))),
    price: { amount: input.price, currency: "INR", unit: input.unit ?? "per person" },
    rating: varyRating(seed),
    reviewCount: varyReviewCount(seed, input.featured),
    summary: input.summary ?? autoSummary(input.title, input.route, input.days, input.flavor, seed),
    highlights: input.highlights ?? autoHighlights(input.route, seed),
    heroImage: img(input.heroImageId, input.heroAlt),
    gallery: (input.gallery ?? [{ id: input.heroImageId, alt: input.heroAlt }]).map((g) =>
      img(g.id, g.alt, 1200)
    ),
    itinerary: buildItinerary(input.route, input.days, seed),
    inclusions: input.inclusions,
    exclusions: input.exclusions,
    bestSeason: input.bestSeason,
    featured: input.featured,
  };
}
