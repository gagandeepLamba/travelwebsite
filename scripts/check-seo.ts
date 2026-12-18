import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { tourPackages } from "../lib/data/packages";
import { localPosts } from "../lib/data/blog-posts";
import { getPackageHref, themeRegistry } from "../lib/data/theme-registry";
import { packageMetaDescription, packageMetaTitle } from "../lib/seo/package-seo";
import { packageCategories } from "../lib/constants/site";
import { quickInquirySchema } from "../lib/validations/inquiry";

const rows = [
  ["/packages", "Compare", "India and international tour packages", "prices and inclusions"],
  ["/flight-booking", "Quote", "domestic and international flight booking", "return fares and baggage"],
  ["/hotel-booking", "Quote", "hotel booking in India", "room rates and availability"],
  ...packageCategories.map(c => ["/packages/" + c.slug, "Compare", c.label, "tour prices and itineraries"]),
  ...themeRegistry.map(t => ["/" + t.path, "Compare", t.label, "package prices and routes"]),
  ...tourPackages.map(p => [getPackageHref(p.slug), "Quote", packageMetaTitle(p), [...new Set(p.destinations)].join(", ") + " itinerary and cost"]),
  ...localPosts.map(p => ["/blog/" + p.slug, "Plan", p.title, p.relatedPages?.[0] ?? ""]),
];
assert.equal(new Set(rows.map(row => row[0])).size, rows.length, "Overlapping canonical URLs");
for (const fn of [packageMetaTitle, packageMetaDescription]) {
  assert.equal(new Set(tourPackages.map(fn)).size, tourPackages.length, fn.name);
}
for (const post of localPosts) {
  assert(themeRegistry.some(t => post.relatedPages?.includes("/" + t.path)), post.slug);
}
const lead = { name: "Example Traveller", phone: "9876543210", email: "example@example.com", persons: "2" };
const hotel = { ...lead, service: "hotel", destination: "Goa", rooms: "1", travelDate: "2099-01-01", endDate: "2099-01-03" };
const flight = { ...lead, service: "flight", origin: "Delhi", destination: "Goa", travelDate: hotel.travelDate };
const tour = { ...lead, service: "package", tour: tourPackages[0].title };
for (const valid of [lead, hotel, flight, tour]) {
  assert.deepEqual(quickInquirySchema.parse(valid), valid);
}
for (const invalid of [
  { ...tour, tour: "" }, { ...tour, persons: "0" }, { ...hotel, rooms: "-1" },
  { ...hotel, endDate: hotel.travelDate }, { ...flight, endDate: "2098-12-31" },
  { ...flight, origin: "goa" }, { ...flight, travelDate: "2000-01-01" },
]) assert(!quickInquirySchema.safeParse(invalid).success);

const csv = [["Path", "Intent", "Primary topic", "Supporting topic or next page"], ...rows]
  .map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(",")).join("\n");
writeFileSync("seo-keyword-map.csv", csv + "\n");
console.log(rows.length, "pages mapped. Catalogue, guide and enquiry checks passed.");
