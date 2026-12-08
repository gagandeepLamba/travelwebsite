"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/constants/site";

/**
 * WebMCP: exposes the site's main actions as tools that in-browser AI agents
 * can call (navigator.modelContext.registerTool). Browsers without WebMCP
 * simply skip this. Tools read the static catalogue at /api/tours and send
 * enquiries through the same /api/inquiries route as the website form.
 */

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
}

interface ModelContext {
  registerTool: (tool: WebMcpTool) => unknown;
  unregisterTool?: (name: string) => void;
}

interface CatalogueTour {
  slug: string;
  title: string;
  url: string;
  nights: number;
  days: number;
  destinations: string[];
  priceFromINR: number;
  priceUnit: string;
  bestSeason: string;
  summary: string;
}

const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
});
const error = (message: string): ToolResult => ({ ...text(message), isError: true });

let catalogue: Promise<CatalogueTour[]> | undefined;
function loadCatalogue(): Promise<CatalogueTour[]> {
  catalogue ??= fetch("/api/tours")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((d: { tours: CatalogueTour[] }) => d.tours)
    .catch((e) => {
      catalogue = undefined; // let the next call retry
      throw e;
    });
  return catalogue;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

const tools: WebMcpTool[] = [
  {
    name: "search_tours",
    description:
      `Search ${siteConfig.name}'s ready-made tour packages (India, Char Dham and other pilgrimages, yoga retreats, Nepal, Bhutan and trips abroad). ` +
      "Returns matching tours with duration, route, starting price in INR and the page URL.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Free text, e.g. 'Kedarnath', 'Kerala honeymoon', 'yoga Rishikesh'." },
        destination: { type: "string", description: "A place the tour must visit, e.g. 'Srinagar'." },
        minDays: { type: "number", description: "Shortest trip length in days." },
        maxDays: { type: "number", description: "Longest trip length in days." },
        maxPriceINR: { type: "number", description: "Highest starting price in Indian rupees." },
        limit: { type: "number", description: "How many tours to return (default 10, max 25)." },
      },
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const tours = await loadCatalogue();
      const words = str(input.query).toLowerCase().split(/\s+/).filter((w) => w.length > 1);
      const destination = str(input.destination).toLowerCase();
      const minDays = num(input.minDays);
      const maxDays = num(input.maxDays);
      const maxPrice = num(input.maxPriceINR);
      const limit = Math.min(Math.max(num(input.limit) ?? 10, 1), 25);

      const scored = tours
        .filter((t) => !destination || t.destinations.some((d) => d.toLowerCase().includes(destination)) || t.title.toLowerCase().includes(destination))
        .filter((t) => (minDays === undefined || t.days >= minDays) && (maxDays === undefined || t.days <= maxDays))
        .filter((t) => maxPrice === undefined || t.priceFromINR <= maxPrice)
        .map((t) => {
          const title = t.title.toLowerCase();
          const route = t.destinations.join(" ").toLowerCase();
          const summary = t.summary.toLowerCase();
          const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 0) + (route.includes(w) ? 2 : 0) + (summary.includes(w) ? 1 : 0), 0);
          return { t, score };
        })
        .filter(({ score }) => words.length === 0 || score > 0)
        .sort((a, b) => b.score - a.score || a.t.priceFromINR - b.t.priceFromINR)
        .slice(0, limit)
        .map(({ t }) => ({
          slug: t.slug,
          title: t.title,
          duration: `${t.nights} nights / ${t.days} days`,
          route: t.destinations.join(" → "),
          priceFrom: `₹${t.priceFromINR.toLocaleString("en-IN")} ${t.priceUnit}`,
          bestSeason: t.bestSeason,
          url: t.url,
        }));

      if (scored.length === 0) {
        return text("No ready-made tour matches. We plan custom trips too: use send_trip_enquiry or see " + `${siteConfig.url}/custom-itineraries`);
      }
      return text({ results: scored, note: "Prices are starting prices; the final quote depends on dates, hotels and group size." });
    },
  },
  {
    name: "get_tour_details",
    description: "Get the full day-by-day itinerary, highlights, inclusions, exclusions and starting price of one tour, by its slug from search_tours.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", description: "The tour slug, e.g. 'kedarnath-yatra'." } },
      required: ["slug"],
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const slug = str(input.slug);
      if (!/^[a-z0-9-]+$/.test(slug)) return error("Give a tour slug from search_tours.");
      const res = await fetch(`/api/tours/${slug}`);
      if (!res.ok) return error(`No tour with slug "${slug}". Use search_tours to find one.`);
      return text(await res.json());
    },
  },
  {
    name: "get_contact_details",
    description: `Phone, WhatsApp, email, office address and hours of ${siteConfig.legalName}.`,
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      const c = siteConfig.contact;
      return text({
        company: siteConfig.legalName,
        phone: c.phone,
        whatsapp: c.whatsapp,
        email: c.email,
        address: [c.address.line1, c.address.city, c.address.state, c.address.postalCode].filter(Boolean).join(", "),
        hours: siteConfig.hours,
        contactPage: `${siteConfig.url}/contact`,
      });
    },
  },
  {
    name: "send_trip_enquiry",
    description:
      `Send a trip enquiry to ${siteConfig.name}'s travel planners, who reply by phone or email. ` +
      "Only call this after the user has agreed to share their name, email and phone with the company.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Traveller's full name." },
        email: { type: "string", description: "Traveller's email address." },
        phone: { type: "string", description: "Phone number with country code." },
        travelDate: { type: "string", description: "Approximate travel date, e.g. '2027-03-15' or 'March 2027'." },
        days: { type: "string", description: "Trip length in days." },
        persons: { type: "string", description: "Number of travellers." },
        comments: { type: "string", description: "Tour of interest and any other wishes (max 1000 characters)." },
      },
      required: ["name", "email", "phone"],
    },
    async execute(input) {
      const payload = {
        source: "quick-inquiry",
        name: str(input.name),
        email: str(input.email),
        phone: str(input.phone),
        travelDate: str(input.travelDate) || undefined,
        days: str(input.days) || (num(input.days) !== undefined ? String(input.days) : undefined),
        persons: str(input.persons) || (num(input.persons) !== undefined ? String(input.persons) : undefined),
        comments: (str(input.comments) || undefined)?.slice(0, 1000),
      };
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 422) {
        const data = await res.json().catch(() => ({}));
        const issues = (data.issues ?? []).map((i: { path?: string[]; message: string }) => `${i.path?.join(".") ?? ""} ${i.message}`.trim());
        return error(`Please fix: ${issues.join("; ") || "invalid details"}`);
      }
      if (!res.ok) {
        return error(`The enquiry could not be sent right now. Please call ${siteConfig.contact.phone} or email ${siteConfig.contact.email}.`);
      }
      return text("Enquiry sent. One of our travel planners will call you shortly.");
    },
  },
];

export function WebMcpTools() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const registered: string[] = [];
    for (const tool of tools) {
      try {
        mc.registerTool(tool);
        registered.push(tool.name);
      } catch {
        // Already registered (e.g. fast refresh) or unsupported shape: skip.
      }
    }
    return () => {
      for (const name of registered) {
        try {
          mc.unregisterTool?.(name);
        } catch {
          /* ignore */
        }
      }
    };
  }, []);
  return null;
}
