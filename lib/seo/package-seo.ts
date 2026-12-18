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

function durationLabel(pkg: TourPackage): string {
  return pkg.duration.days === 1 ? "1 day" : pkg.duration.days + " days";
}

export function packageMetaTitle(pkg: TourPackage): string {
  return `${pkg.title} (${durationLabel(pkg)})`;
}

/** Use the package's own description so search snippets differ by actual trip. */
export function packageMetaDescription(pkg: TourPackage): string {
  const route = [...new Set(pkg.destinations)].slice(0, 3).join(", ");
  const offer = pkg.title + " from " + inr(pkg.price.amount) + " " + pkg.price.unit + ".";
  return offer + " Explore " + route + ". Check the " + pkg.duration.days + "-day itinerary, inclusions and availability for your dates.";
}

/**
 * Questions people actually ask before booking, answered from the package's
 * own data, so the visible FAQ and its FAQPage markup always match the page.
 */
export function packageFaqs(pkg: TourPackage): { question: string; answer: string }[] {
  const { nights, days } = pkg.duration;
  const first = pkg.itinerary[0];
  const last = pkg.itinerary[pkg.itinerary.length - 1];
  const stops = pkg.destinations;

  const faqs = [
    {
      question: `How long is this tour?`,
      answer: `${nights} nights and ${days} days. ${
        first ? `The first day is ${first.title.toLowerCase()}` : "The trip starts on arrival"
      }${last && days > 1 ? `, and the final day is ${last.title.toLowerCase()}` : ""}. Check your arrival and departure times against the itinerary.`,
    },
    {
      question: "What does the starting price include?",
      answer: `The starting price is ${inr(pkg.price.amount)} ${pkg.price.unit}. It includes ${listJoin(lower(pkg.inclusions))}; it doesn't include ${listJoin(lower(pkg.exclusions))}. Your final quote depends on travel dates, hotel choice and group size. We'll confirm the price with you before you book.`,
    },
    {
      question: "Which places will we visit?",
      answer: `The route includes ${listJoin(stops)}. The day-by-day plan above explains how the trip moves between each stop.`,
    },
    {
      question: "When is a good time to go?",
      answer: `${pkg.bestSeason} is usually the best time for this route. Conditions can vary, so tell us your dates and we'll help you check what to expect.`,
    },
    {
      question: "Can I change the itinerary?",
      answer:
        "Usually, yes. Tell us which dates, stops or hotel arrangements you'd like to change, and a travel planner can let you know what is possible and how it affects the price.",
    },
  ];
  return faqs;
}
