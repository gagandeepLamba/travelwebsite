import type { TourPackage } from "@/lib/types";

function inr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function lower(items: string[]): string[] {
  return items.map((i) => (/^[A-Z][a-z]/.test(i) && !/^[A-Z][a-z]+ [A-Z]/.test(i) ? i.charAt(0).toLowerCase() + i.slice(1) : i));
}

function trimTo(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—–-]+$/, "")}…`;
}

function durationLabel(pkg: TourPackage): string {
  return `${pkg.duration.nights}N/${pkg.duration.days}D`;
}

const BRAND_SUFFIX = " | Plan Our Travel"; // added by the root title template
const TITLE_MAX = 60; // about what Google shows before truncating

/**
 * Search-intent title ("kedarnath yatra package price itinerary") that fits
 * Google's ~60 characters including the brand suffix. Long tour names drop
 * the suffix rather than get cut off mid-word.
 */
export function packageMetaTitle(pkg: TourPackage): string | { absolute: string } {
  const base = `${pkg.title} ${durationLabel(pkg)}`;
  const room = TITLE_MAX - BRAND_SUFFIX.length;
  if (`${base}: Itinerary & Price`.length <= room) return `${base}: Itinerary & Price`;
  if (base.length <= room) return base;
  return { absolute: trimTo(base, TITLE_MAX) };
}

/** ~155-character description that reads as a sentence, not a keyword list. */
export function packageMetaDescription(pkg: TourPackage): string {
  const where = pkg.destinations.slice(0, 4).join(", ");
  // Leading with the tour name keeps similar tours (same towns, same price)
  // from sharing a description.
  return trimTo(
    `${pkg.title}: ${pkg.duration.nights} nights in ${where}, from ${inr(pkg.price.amount)} ${pkg.price.unit}. Day-by-day plan, inclusions and the best time to go.`,
    158
  );
}

/**
 * Questions people actually ask before booking, answered from the package's
 * own data — so the visible FAQ and its FAQPage markup always match the page.
 */
export function packageFaqs(pkg: TourPackage): { question: string; answer: string }[] {
  const { nights, days } = pkg.duration;
  const first = pkg.itinerary[0];
  const last = pkg.itinerary[pkg.itinerary.length - 1];
  const stops = pkg.destinations;

  const faqs = [
    {
      question: `How many days is the ${pkg.title}?`,
      answer: `${nights} nights and ${days} days. ${
        first ? `Day 1 is "${first.title.toLowerCase()}"` : "The trip starts on arrival"
      }${last && days > 1 ? ` and day ${days} is ${last.title.toLowerCase()}` : ""}, so plan your flights or trains around those two days.`,
    },
    {
      question: `How much does the ${pkg.title} cost?`,
      answer: `It starts from ${inr(pkg.price.amount)} ${pkg.price.unit}. That includes ${listJoin(lower(pkg.inclusions))}. It doesn't include ${listJoin(lower(pkg.exclusions))}. The final price depends on your dates, hotel category and group size, and we confirm it in writing before you pay anything.`,
    },
    {
      question: `Which places does the ${pkg.title} cover?`,
      answer: `${listJoin(stops)}. The day-by-day itinerary above shows where you stay each night and how you travel between stops.`,
    },
    {
      question: `What is the best time to do the ${pkg.title}?`,
      answer: `${pkg.bestSeason}. Outside that window the trip may still be possible, but weather, closures or crowds make it harder. Tell us your dates and we'll say honestly whether they work.`,
    },
    {
      question: "Can I change the itinerary, hotels or dates?",
      answer:
        "Yes. Every package is a starting point: we can add or drop days, upgrade or downgrade hotels, add flights or trains, and plan around a special occasion. Send an enquiry or WhatsApp us and a planner will rework it with you.",
    },
  ];
  return faqs;
}
