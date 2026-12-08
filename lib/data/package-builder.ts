import type { TourPackage, TourImage, ItineraryDay } from "@/lib/types";
import type { PackageCategorySlug } from "@/lib/constants/site";
import { getPlace, type PlaceGuide } from "@/lib/data/places";
import { moreDays, retreatDays, type ExtraDay } from "@/lib/data/place-days";
import { distanceKm } from "@/lib/data/place-coords";

export function img(id: string, alt: string, w = 1600): TourImage {
  return { url: `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`, alt };
}

function pick<T>(options: T[], seed: number): T {
  return options[((seed % options.length) + options.length) % options.length];
}

/** Splits items into `parts` contiguous groups, keeping route order. */
function chunk<T>(items: T[], parts: number): T[][] {
  const result: T[][] = [];
  let start = 0;
  for (let i = 0; i < parts; i++) {
    const size = Math.ceil((items.length - start) / (parts - i));
    result.push(items.slice(start, start + size));
    start += size;
  }
  return result.filter((g) => g.length > 0);
}

function firstSentence(text: string): string {
  return text.split(/(?<=[.!?])\s+(?=[A-Z])/)[0];
}

// Only used for places not yet in the place guide (lib/data/places.ts).
// Every route stop on the site has an entry there; these are a safety net.
const DRIVE_LINES: ((from: string, to: string) => string)[] = [
  (from, to) => `After breakfast, drive from ${from} to ${to}.`,
  (from, to) => `On the road today from ${from} to ${to}, stopping wherever the views earn it.`,
  (from, to) => `Your driver takes you on from ${from} to ${to}.`,
];

// Straight-line distance beyond which a hop is a flight or train, not a drive.
const LONG_HAUL_KM = 450;

const LONG_HAUL_LINES: ((from: string, to: string) => string)[] = [
  (from, to) => `A travel day: from ${from} you fly or take the train towards ${to}. We book the tickets and have a car waiting at the other end.`,
  (from, to) => `${from} to ${to} is too far to drive, so you fly or take an overnight train; we handle the tickets and the transfers at both ends.`,
];

const BUFFER_DAY_LINES: ((city: string) => string)[] = [
  (city) => `A spare day in ${city}. Mountain roads close for landslides and snow more often than anyone would like, so we keep this day in hand; if it isn't needed, it's a day to rest and acclimatise.`,
  (city) => `We hold this day in ${city} as a buffer for weather and road closures, which are common at altitude. If everything runs to plan, use it to rest — your body will thank you.`,
];

const SLOW_DAY_LINES: ((city: string) => string)[] = [
  (city) => `A free day in ${city}. Sleep in, revisit a favourite spot, or ask your driver about places the guidebooks skip.`,
  (city) => `Nothing is scheduled today in ${city} — after a few days on the move, most travellers are glad of it. Your car and driver are on hand if you'd like to go out.`,
  (city) => `A slow day in ${city} for shopping, a spa or simply sitting with a view. We can book an optional excursion if you'd rather keep going.`,
];

function arrivalLine(city: string): string {
  const place = getPlace(city);
  if (place?.arrive) return place.arrive;
  return `We meet you on arrival in ${city} and take you to your hotel. The rest of the day is yours to settle in.`;
}

type DayLine = { title: string; description: string };

const RETREAT_FALLBACK: ((city: string) => string)[] = [
  (city) => `Morning practice and breathwork, a free afternoon in ${city}, and a guided meditation before dinner.`,
  (city) => `Two practice sessions with rest in between. Your teacher adjusts the pace to how the group is feeling by now.`,
  (city) => `Morning practice, then a free afternoon — a massage, a walk, or simply time to read and rest.`,
];

function fallbackDay(city: string, n: number, seed: number, retreat: boolean): DayLine {
  const place = getPlace(city);
  if (retreat) return { title: `Practice day in ${city}`, description: pick(RETREAT_FALLBACK, seed + n)(city) };
  if (place?.mountain) return { title: `Buffer day in ${city}`, description: pick(BUFFER_DAY_LINES, seed + n)(city) };
  return { title: `Free day in ${city}`, description: pick(SLOW_DAY_LINES, seed + n)(city) };
}

/** Extra days available at a stop, in the order we'd use them. */
function extraDayPool(city: string, isStart: boolean, retreat: boolean): DayLine[] {
  const toLine = (d: ExtraDay): DayLine => ({ title: d.title, description: d.day });
  if (retreat && retreatDays[city]) return retreatDays[city].map(toLine);
  const place = getPlace(city);
  const pool: DayLine[] = [];
  // The start city's arrival day uses its `arrive` note, so its main
  // sightseeing day is still unused.
  if (isStart && place) pool.push({ title: place.title ?? `${city} sightseeing`, description: place.day });
  pool.push(...(moreDays[city] ?? []).map(toLine));
  return pool;
}

function travelDay(from: string, to: string, seed: number): { title: string; description: string } {
  const place = getPlace(to);
  const km = distanceKm(from, to);
  const longHaul = km !== undefined && km > LONG_HAUL_KM;
  const gettingThere = longHaul
    ? [pick(LONG_HAUL_LINES, seed)(from, to), place?.reach].filter(Boolean).join(" ")
    : (place?.reach ?? pick(DRIVE_LINES, seed)(from, to));
  return {
    title: place?.title ?? `${from} to ${to}`,
    description: place
      ? `${gettingThere} ${place.reach || longHaul ? place.day : (place.afterDrive ?? place.day)}`
      : gettingThere,
  };
}

function departureLine(city: string, loopsBackFrom?: string): string {
  const place = getPlace(city);
  const exit = place?.exit ?? `We drop you in ${city} for your onward journey.`;
  return loopsBackFrom ? `Drive back from ${loopsBackFrom} to ${city}. ${exit}` : `Check out after breakfast. ${exit}`;
}

/**
 * Builds a day-by-day plan from an ordered list of route stops, using the
 * place guide so each day describes what actually happens there.
 */
export function buildItinerary(route: string[], days: number, seed = 0, retreat = false): ItineraryDay[] {
  const stops = route.filter((s, i) => s && (i === 0 || !getPlace(s)?.passThrough));
  const first = stops[0] ?? "your destination";
  const last = stops[stops.length - 1] ?? first;
  const loopsBack = stops.length > 1 && last === first;
  const middleStops = loopsBack ? stops.slice(1, -1) : stops.slice(1);

  if (days <= 1) {
    const covered = stops.map((s) => getPlace(s)).filter((p): p is PlaceGuide => !!p);
    return [
      {
        day: 1,
        title: `${first} day trip`,
        description:
          covered.length > 0
            ? `${covered.map((p) => firstSentence(p.day)).join(" ")} We have you back by evening.`
            : `A full day covering ${stops.join(", ")}, back by evening.`,
      },
    ];
  }

  const middleDays = days - 2;
  const lines: DayLine[] = [];

  if (middleStops.length <= middleDays) {
    // One segment per stop: its arrival/travel day, then any extra days there.
    const segments: { city: string; lines: DayLine[] }[] = [
      { city: first, lines: [{ title: `Arrive in ${first}`, description: arrivalLine(first) }] },
    ];
    let prev = first;
    middleStops.forEach((stop, i) => {
      segments.push({ city: stop, lines: [travelDay(prev, stop, seed + i)] });
      prev = stop;
    });

    const seen = new Set<string>();
    const pools = segments.map((seg, i) => {
      if (seen.has(seg.city)) return [];
      seen.add(seg.city);
      return extraDayPool(seg.city, i === 0, retreat);
    });

    // Hand out spare days round-robin, so a long trip lingers a little
    // everywhere rather than piling up idle days at the last stop.
    let extra = middleDays - middleStops.length;
    let progress = true;
    while (extra > 0 && progress) {
      progress = false;
      for (let i = 0; i < segments.length && extra > 0; i++) {
        const next = pools[i].shift();
        if (next) {
          segments[i].lines.push(next);
          extra--;
          progress = true;
        }
      }
    }

    const stay = segments[segments.length - 1];
    for (let n = 0; extra > 0; n++, extra--) stay.lines.push(fallbackDay(stay.city, n, seed, retreat));

    for (const seg of segments) lines.push(...seg.lines);
  } else {
    lines.push({ title: `Arrive in ${first}`, description: arrivalLine(first) });
    const groups = chunk(middleStops, middleDays);
    let prev = first;
    groups.forEach((group, i) => {
      if (group.length === 1) {
        lines.push(travelDay(prev, group[0], seed + i));
      } else {
        const notes = group.map((g) => {
          const p = getPlace(g);
          return p ? firstSentence(p.day) : g;
        });
        lines.push({
          title: group.join(" & "),
          description: `A full day on the road, taking in ${group.join(" and ")}. ${notes.join(" ")}`,
        });
      }
      prev = group[group.length - 1];
    });
  }

  const lastVisited = loopsBack ? (middleStops[middleStops.length - 1] ?? first) : undefined;
  lines.push({
    title: "Departure",
    description: departureLine(loopsBack ? first : last, lastVisited),
  });

  return lines.slice(0, days).map((l, i) => ({ day: i + 1, ...l }));
}

export function autoHighlights(route: string[], seed = 0, extra: string[] = []): string[] {
  const picks = Array.from(new Set(route.filter(Boolean)))
    .map((stop) => getPlace(stop)?.title ?? stop)
    .slice(0, 4);
  return [...picks, ...extra].slice(0, 5);
}

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

function spell(n: number): string {
  return NUMBER_WORDS[n] ?? String(n);
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// Highlight phrases start with either a proper noun ("Kedarnath & Badrinath
// darshan", "Mahabodhi Temple…") or an ordinary word ("Daily yoga…"). Only
// the ordinary ones are lower-cased when they move mid-sentence.
const ORDINARY_LEADS = new Set([
  "All", "Daily", "Traditional", "Romantic", "Multi-island", "Onboard", "Sunrise", "Sunset", "Evening",
  "Morning", "Private", "Comfortable", "Experienced", "Priority", "Guided", "Overnight", "Boat", "Scenic",
  "Optional", "Candlelight", "Easy", "Full", "Complete", "Ancient", "Sacred", "Holy", "Ritual", "Camel",
  "Jeep", "Houseboat", "Helicopter", "Spiritual", "Luxury", "Heritage", "Local", "Hot", "Ayurvedic",
  "Yoga", "Snorkelling", "Scuba", "Water", "Village", "Tea", "Wildlife", "Beach", "Cable", "Gondola",
  "Snow", "Shikara", "Desert", "Hand-picked", "Handpicked", "Hotel", "Visit", "Darshan", "Trek", "No",
]);

function midSentence(text: string): string {
  const firstWord = text.split(/\s/)[0];
  return ORDINARY_LEADS.has(firstWord) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

/**
 * A two-sentence summary in a planner's voice: where the trip goes, then the
 * two things it's really about (from the package's own highlights) and when to go.
 */
export function autoSummary(
  title: string,
  route: string[],
  days: number,
  flavor: string,
  seed = 0,
  highlights: string[] = [],
  bestSeason = ""
): string {
  const stops = Array.from(new Set(route.filter(Boolean)));
  const loops = route.length > 1 && route[0] === route[route.length - 1];
  const start = stops[0];
  const rest = stops.slice(1);

  let where: string;
  if (rest.length === 0) where = `in ${start}`;
  else if (loops) where = `from ${start}, taking in ${listJoin(rest)}`;
  else if (rest.length === 1) where = `from ${start} to ${rest[0]}`;
  else where = `from ${start} to ${rest[rest.length - 1]}, via ${listJoin(rest.slice(0, -1))}`;

  const length = days <= 10 ? `${spell(days).replace(/^./, (c) => c.toUpperCase())} days` : `${days} days`;
  const lead = pick(
    [
      `${length} ${where} — a ${flavor} with the logistics handled for you.`,
      `A ${days}-day ${flavor} ${where}, with every transfer arranged.`,
      `${length}${where.startsWith("in ") ? " " : ", "}${where}. We plan the stays, the transfers and the timings; you just turn up.`,
    ],
    seed
  );

  const notable = highlights.filter((h) => h.length < 70 && !h.includes(",")).slice(0, 2).map(midSentence);
  const focus = notable.length > 0 ? ` The trip is built around ${listJoin(notable)}.` : "";
  const season = bestSeason
    ? ` Best time to go: ${bestSeason.replace(/\s*–\s*/g, " to ").replace(/^Year-round/, "year-round")}.`
    : "";
  return `${lead}${focus}${season}`;
}

export function estimatePrice(nights: number, perNightRate: number, base = 3000): number {
  const raw = base + nights * perNightRate;
  return Math.max(1, Math.round(raw / 1000)) * 1000 - 1;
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
  /** Yoga/wellness stays: build practice days instead of sightseeing days. */
  retreat?: boolean;
  /** A hand-written itinerary, used instead of the generated one. */
  itinerary?: ItineraryDay[];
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
    summary:
      input.summary ??
      autoSummary(input.title, input.route, input.days, input.flavor, seed, input.highlights, input.bestSeason),
    highlights: input.highlights ?? autoHighlights(input.route, seed),
    heroImage: img(input.heroImageId, input.heroAlt),
    gallery: (input.gallery ?? [{ id: input.heroImageId, alt: input.heroAlt }]).map((g) =>
      img(g.id, g.alt, 1200)
    ),
    itinerary: input.itinerary ?? buildItinerary(input.route, input.days, seed, input.retreat ?? false),
    inclusions: input.inclusions,
    exclusions: input.exclusions,
    bestSeason: input.bestSeason,
    featured: input.featured,
  };
}
