/**
 * Month-by-month travel ratings used by /best-time-to-visit.
 *   best  = ideal conditions
 *   good  = fine, with a trade-off (heat, rain, cold, crowds)
 *   avoid = we generally advise against it
 *   closed = the shrine, park or road is shut
 * Order of `months` is January to December.
 */

export type MonthRating = "best" | "good" | "avoid" | "closed";

export interface BestTimeDestination {
  slug: string;
  name: string;
  href: string;
  summary: string;
  months: MonthRating[];
  notes: { when: string; text: string }[];
}

const b = "best", g = "good", a = "avoid", c = "closed";

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export const bestTime: BestTimeDestination[] = [
  {
    slug: "char-dham",
    name: "Char Dham",
    href: "/char-dham-yatra",
    summary: "The temples open from late April or May to around early November. May, June, September and October are the best months.",
    months: [c, c, c, c, b, b, a, a, b, b, g, c],
    notes: [
      { when: "May–June", text: "Peak season: good weather, biggest crowds, highest hotel rates." },
      { when: "July–August", text: "Monsoon. Landslides on the hill roads are common and delays are likely." },
      { when: "September–October", text: "Clear skies and fewer pilgrims. Many people's favourite time." },
      { when: "November", text: "The temples close for winter between late October and mid-November." },
    ],
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    href: "/kashmir-tour-packages",
    summary: "Good all year in different ways: snow from December to February, tulips in spring, meadows in summer and gold in autumn.",
    months: [g, g, g, b, b, b, g, g, b, b, g, g],
    notes: [
      { when: "December–February", text: "Snow season in Gulmarg and Pahalgam. Very cold; flights can be delayed by snow." },
      { when: "April–June", text: "Spring and early summer: tulips in Srinagar, green meadows, pleasant days." },
      { when: "July–August", text: "Warm and busy, with the Amarnath Yatra under way." },
      { when: "September–October", text: "Clear, settled weather and autumn colours in the chinar trees." },
    ],
  },
  {
    slug: "ladakh",
    name: "Leh Ladakh",
    href: "/leh-ladakh-tour-packages",
    summary: "A short summer season. June to September is when the high roads are open and the weather is settled.",
    months: [a, a, a, a, g, b, b, g, b, g, a, a],
    notes: [
      { when: "May", text: "The season opens. Overland roads usually open around late May or June." },
      { when: "June–July", text: "Peak season: everything open, lakes at their most vivid, busiest months." },
      { when: "September", text: "Often the clearest month, with fewer visitors." },
      { when: "November–April", text: "Extreme cold. Only by air, and only for well-prepared winter trips." },
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    href: "/kerala-tour-packages",
    summary: "October to March is the dry, comfortable season. The monsoon is green, quiet and the traditional time for Ayurveda.",
    months: [b, b, g, g, g, g, g, g, g, b, b, b],
    notes: [
      { when: "October–March", text: "Main season. December and January are busiest and most expensive." },
      { when: "April–May", text: "Hot and humid on the coast; the hills around Munnar stay pleasant." },
      { when: "June–August", text: "Monsoon: heavy rain, lowest prices, ideal for Ayurvedic treatments." },
    ],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    href: "/rajasthan-tour-packages",
    summary: "November to February is the season: warm days and cool evenings. Summer heat is severe.",
    months: [b, b, g, a, a, a, g, g, g, g, b, b],
    notes: [
      { when: "November–February", text: "Best weather. Late December is the busiest and priciest time." },
      { when: "April–June", text: "Very hot, often above 40°C. We advise against it." },
      { when: "July–September", text: "Monsoon makes Udaipur green and its lakes full; fewer tourists." },
    ],
  },
  {
    slug: "golden-triangle",
    name: "Golden Triangle",
    href: "/golden-triangle-tour",
    summary: "October to March, with February and March often the most comfortable. Expect morning fog in late December and January.",
    months: [g, b, b, g, a, a, g, g, g, b, b, g],
    notes: [
      { when: "October–November", text: "Pleasant days and clear skies." },
      { when: "December–January", text: "Cold mornings and fog that can delay trains and flights." },
      { when: "May–June", text: "Extreme heat in Delhi, Agra and Jaipur." },
    ],
  },
  {
    slug: "goa",
    name: "Goa",
    href: "/goa-tour-packages",
    summary: "November to February is the beach season. The monsoon is green and empty but the sea is rough.",
    months: [b, b, g, g, a, a, g, g, g, g, b, b],
    notes: [
      { when: "November–February", text: "Main season. Christmas and New Year are the busiest weeks." },
      { when: "May", text: "Hot and humid before the monsoon arrives." },
      { when: "June–September", text: "Monsoon: many beach shacks close and swimming isn't safe." },
    ],
  },
  {
    slug: "himachal",
    name: "Himachal (Manali, Shimla)",
    href: "/himachal-tour-packages",
    summary: "March to June and September to November are best. Winter brings snow; the monsoon brings landslides.",
    months: [g, g, g, b, b, b, a, a, b, b, g, g],
    notes: [
      { when: "December–February", text: "Snow in Manali and Shimla. Some high roads close." },
      { when: "April–June", text: "Pleasant weather and the busiest season." },
      { when: "July–August", text: "Monsoon landslides often block roads." },
    ],
  },
  {
    slug: "sikkim",
    name: "Sikkim",
    href: "/sikkim-tour-packages",
    summary: "March to May for rhododendrons, October and November for the clearest mountain views.",
    months: [g, g, b, b, b, g, a, a, g, b, b, g],
    notes: [
      { when: "March–May", text: "Spring flowers and mild weather." },
      { when: "July–August", text: "Heavy monsoon rain and frequent road blocks." },
      { when: "October–November", text: "Clear skies and the best views of Kanchenjunga." },
    ],
  },
  {
    slug: "andaman",
    name: "Andaman Islands",
    href: "/andaman-lakshadweep-packages",
    summary: "November to April is the calm-sea season for beaches, diving and snorkelling.",
    months: [b, b, b, b, g, a, a, a, a, g, b, b],
    notes: [
      { when: "November–April", text: "Calm seas and clear water. Best for diving." },
      { when: "June–September", text: "Monsoon: rough seas and some ferry cancellations." },
    ],
  },
  {
    slug: "rishikesh",
    name: "Rishikesh (yoga)",
    href: "/yoga-retreat-packages",
    summary: "February to April and September to November are ideal for retreats.",
    months: [g, b, b, b, g, g, a, a, b, b, b, g],
    notes: [
      { when: "March", text: "The International Yoga Festival is held in Rishikesh." },
      { when: "July–August", text: "Heavy monsoon rain." },
      { when: "December–January", text: "Cold mornings in unheated practice halls." },
    ],
  },
  {
    slug: "valley-of-flowers",
    name: "Valley of Flowers",
    href: "/uttarakhand-tour-packages",
    summary: "Open from June to October. Mid-July to mid-August is peak flowering.",
    months: [c, c, c, c, c, g, b, b, g, g, c, c],
    notes: [
      { when: "June", text: "Snowmelt and the first flowers; mostly dry." },
      { when: "July–August", text: "Peak bloom, during the monsoon. Expect rain." },
      { when: "September–October", text: "Fewer flowers, clear skies, easy walking." },
    ],
  },
  {
    slug: "nepal",
    name: "Nepal",
    href: "/nepal-tour-packages",
    summary: "October–November and March–April are the classic seasons for clear mountain views.",
    months: [g, g, b, b, g, a, a, a, g, b, b, g],
    notes: [
      { when: "October–November", text: "Clearest skies and the main trekking season." },
      { when: "March–April", text: "Spring, with rhododendrons in bloom." },
      { when: "June–August", text: "Monsoon: cloud hides the mountains." },
    ],
  },
];

/** "Nov–Feb, Sep" style list of the months rated `rating`, wrapping round the year. */
export function monthRanges(months: MonthRating[], rating: MonthRating): string {
  const on = months.map((m) => m === rating);
  if (!on.some(Boolean)) return "";
  if (on.every(Boolean)) return "All year";
  // Start scanning just after a month that is off, so wrapped ranges stay whole.
  const start = (on.findIndex((x) => !x) + 1) % 12;
  const ranges: string[] = [];
  let i = 0;
  while (i < 12) {
    const idx = (start + i) % 12;
    if (!on[idx]) { i++; continue; }
    let j = i;
    while (j + 1 < 12 && on[(start + j + 1) % 12]) j++;
    const from = MONTHS[idx], to = MONTHS[(start + j) % 12];
    ranges.push(from === to ? from : `${from}–${to}`);
    i = j + 1;
  }
  return ranges.join(", ");
}
