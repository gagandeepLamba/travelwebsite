import type { PortableTextBlock } from "@portabletext/types";
import { placePhoto } from "@/lib/data/package-images";
import type { BlogPost } from "@/lib/journal";

/**
 * Journal posts written in-house. Bodies use a tiny markdown subset that is
 * turned into Portable Text, so they render exactly like CMS posts:
 *   ## Heading   ### Subheading   - list item   **bold**   [text](/link)
 * Paragraphs are separated by a blank line.
 */

let keySeq = 0;
const key = () => `k${(keySeq++).toString(36)}`;

function inline(text: string) {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children: { _type: "span"; _key: string; text: string; marks: string[] }[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) children.push({ _type: "span", _key: key(), text: text.slice(last, m.index), marks: [] });
    if (m[1]) {
      children.push({ _type: "span", _key: key(), text: m[1], marks: ["strong"] });
    } else {
      const k = key();
      markDefs.push({ _key: k, _type: "link", href: m[3] });
      children.push({ _type: "span", _key: key(), text: m[2], marks: [k] });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) children.push({ _type: "span", _key: key(), text: text.slice(last), marks: [] });
  return { markDefs, children };
}

function toBlocks(source: string): PortableTextBlock[] {
  const blocks: PortableTextBlock[] = [];
  for (const chunk of source.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.every((l) => l.startsWith("- "))) {
      for (const l of lines) {
        blocks.push({ _type: "block", _key: key(), style: "normal", listItem: "bullet", level: 1, ...inline(l.slice(2)) });
      }
      continue;
    }
    const text = lines.join(" ");
    const heading = /^(#{2,3}) (.*)$/.exec(text);
    if (heading) {
      blocks.push({ _type: "block", _key: key(), style: heading[1] === "##" ? "h2" : "h3", ...inline(heading[2]) });
    } else {
      blocks.push({ _type: "block", _key: key(), style: "normal", ...inline(text) });
    }
  }
  return blocks;
}

const category = {
  pilgrimage: { title: "Pilgrimage", slug: "pilgrimage" },
  itineraries: { title: "Itineraries", slug: "itineraries" },
  seasonal: { title: "Seasonal guides", slug: "seasonal-guides" },
  tips: { title: "Travel tips", slug: "travel-tips" },
};

interface Draft {
  slug: string;
  title: string;
  excerpt: string;
  photo: [place: string, index: number];
  categories: (keyof typeof category)[];
  publishedAt: string;
  body: string;
}

const drafts: Draft[] = [
  {
    slug: "kerala-houseboat-or-day-cruise",
    title: "Kerala backwaters: overnight houseboat or a day cruise?",
    excerpt:
      "An overnight houseboat is the trip most people picture, but it isn't right for everyone. Here's how the two options actually compare, and where Kumarakom fits in.",
    photo: ["Alleppey", 0],
    categories: ["tips"],
    publishedAt: "2026-12-09T09:00:00+05:30",
    body: `
Almost every Kerala enquiry we get includes the word "houseboat". It's the picture people have in their heads: a thatched kettuvallam sliding past coconut palms while lunch is cooked on board. That trip is real and it's lovely. It's also not the only way to see the backwaters, and for some travellers it isn't the best one.

## How an overnight houseboat day actually runs

Most houseboats board around midday at Alleppey (Alappuzha) or Kumarakom. You cruise through the afternoon, stop at a village or a toddy shop if you want, and drink tea on the top deck as the light goes gold. Then, a little before dark, the boat moors for the night. Houseboats aren't allowed to cruise after sunset, so the evening and the night are spent tied up at the bank. Breakfast is served on board and you're usually back on land by about nine the next morning.

So an "overnight cruise" is really four or five hours of moving water, a quiet evening, and a night on the boat. People who love it say the evening is the best part: the crew cooking karimeen (pearl spot fish), frogs and crickets starting up, nothing to do. People who don't love it found the night long and the cabin small.

## When a day cruise makes more sense

- **Travelling with young children or older parents.** A cabin with steps, a narrow deck and a shared deck rail is fine for a few hours and tiring for a whole night.
- **You're short on time.** A day cruise from Alleppey gives you most of the scenery in five or six hours, and you sleep in a proper hotel.
- **You want the small canals.** Big houseboats stick to the wider waterways. A shikara or a country canoe can go down the narrow village canals, which is where you see everyday life up close.

## Alleppey or Kumarakom?

Alleppey has far more boats, so there's more choice at every price, but on a busy weekend the main channels can feel crowded. Kumarakom sits on the other side of Vembanad Lake. It's quieter, the resorts are more spread out, and the bird sanctuary there is worth an early morning. If you want the classic houseboat experience, Alleppey. If you want a slower stay with a boat trip as one part of it, Kumarakom.

## When to go

September to March is the comfortable window. The monsoon months, roughly June to August, bring heavy rain and some days when boats don't go out, though the landscape is at its greenest. If you're around in August, the Nehru Trophy snake boat race on Punnamada Lake near Alleppey is worth planning a day around.

## A few things we tell everyone

- Ask whether the air-conditioning runs all day or only at night. On many boats it's night only.
- A private boat for your group costs more than sharing, but you choose the pace and the stops.
- Tell the crew about food preferences when you board. Kerala home cooking is a highlight, and they're happy to adjust spice levels.

Our [Kerala tour packages](/kerala-tour-packages) include both styles, and we're glad to swap one for the other. If you can't decide, tell us who's travelling and we'll tell you honestly which one we'd pick.
`,
  },
  {
    slug: "golden-triangle-how-many-days",
    title: "How many days do you need for the Golden Triangle?",
    excerpt:
      "Delhi, Agra and Jaipur can be done in three days, but should they be? A planner's honest answer, with the timings and closing days that catch people out.",
    photo: ["Taj Mahal", 0],
    categories: ["tips", "itineraries"],
    publishedAt: "2026-12-05T09:00:00+05:30",
    body: `
The Golden Triangle is the route most first-time visitors to India start with: Delhi, Agra and Jaipur, joined in a rough triangle. The first question is always how long it takes. The short answer is five days if you can, four at a push, and three only if you don't mind seeing things through a car window.

## The distances, roughly

- **Delhi to Agra:** about three to four hours on the Yamuna Expressway, or under two hours on the faster trains.
- **Agra to Jaipur:** around four to five hours by road. Fatehpur Sikri is on the way and worth the stop.
- **Jaipur back to Delhi:** about five hours by road, depending on traffic leaving Jaipur and entering Delhi.

None of these drives is hard, but each one eats half a day. That's why three-day versions feel rushed: two of the three days are mostly road.

## What five days looks like

- **Day 1, Delhi.** Old Delhi in the morning (Jama Masjid and a cycle-rickshaw through Chandni Chowk), then Humayun's Tomb and Qutub Minar.
- **Day 2, to Agra.** Drive down, check in, and see Agra Fort in the afternoon. Mehtab Bagh across the river at sunset gives you the Taj from the back, without the crowds.
- **Day 3, Taj Mahal and on to Jaipur.** The Taj at opening time, then the drive to Jaipur with a stop at Fatehpur Sikri.
- **Day 4, Jaipur.** Amber Fort in the morning before the heat and the queues, then the City Palace, Jantar Mantar and Hawa Mahal.
- **Day 5, back to Delhi.** A slow morning, a last bazaar, and the drive or flight out.

Add a sixth day and you can stay an extra night in Jaipur, which is the city people most often wish they'd had longer in. Add two or three more and Ranthambore for tigers, or Varanasi by overnight train or a short flight, fits in neatly.

## The things that catch people out

**The Taj Mahal is closed on Fridays.** On Fridays it opens only for prayers at the mosque inside the complex, not for sightseeing. If your dates put you in Agra on a Friday, swap the order of the cities rather than missing it.

**Winter fog is real.** From late December into January, mornings in Delhi and Agra can be thick with fog. Trains run late, early flights get delayed, and a sunrise at the Taj can be a white wall. It usually lifts by late morning, so we build in slack and keep the Taj visit flexible on those dates.

**Monuments close on other days too.** Several museums close on Mondays, and some sites shut earlier than you'd expect. We plan the order around these so you're never standing at a locked gate.

## Is three days ever enough?

If it's a stopover and the Taj is the one thing you must see, yes, three days works. You'll see the big three monuments and very little else. If you have the time, the fourth and fifth days are where the trip stops being a checklist.

Our [Golden Triangle tour](/golden-triangle-tour) page has itineraries from three days up to longer versions with Rajasthan or Varanasi added. Tell us your dates and we'll check them against closing days and festivals before you book anything.
`,
  },
  {
    slug: "kashmir-in-winter-snow-guide",
    title: "Kashmir in winter: a practical guide to Gulmarg and Pahalgam in the snow",
    excerpt:
      "December to February is when Kashmir turns white. What the cold is really like, how the Gulmarg Gondola works, and why we always add a spare day.",
    photo: ["Gulmarg", 0],
    categories: ["seasonal"],
    publishedAt: "2026-12-02T09:00:00+05:30",
    body: `
Kashmir in summer is meadows and lakes. Kashmir in winter is a different place: snow on the roofs in Srinagar, Gulmarg covered from end to end, and the whole valley moving a little slower. If you've seen it in summer, a winter trip feels like visiting somewhere new. If you haven't, it's a lovely way to see it for the first time, as long as you go prepared.

## How cold is it?

Properly cold. The coldest stretch of the Kashmiri winter has its own name, **Chillai Kalan**, forty days that start on 21 December and run to the end of January. Night temperatures in Srinagar regularly drop below freezing, and in Gulmarg it's colder still. Parts of Dal Lake sometimes freeze at the edges in a hard cold spell.

Hotels and houseboats are heated, and you'll quickly see why Kashmiris wear the pheran, a long woollen cloak, often with a kangri (a small clay pot of embers in a wicker basket) tucked underneath. Bring thermals, a down jacket, waterproof boots with grip, gloves and a warm hat. Most other things can be bought or hired locally.

## Gulmarg and the Gondola

Gulmarg is the heart of a winter trip. The Gulmarg Gondola runs in two stages. The first goes up to Kongdoori, where there are gentle slopes for beginners and for anyone who just wants to play in the snow. The second climbs to the Apharwat ridge, close to 4,000 metres, with views across to the high peaks on clear days. Phase two is often closed on windy or stormy days, so don't plan your whole visit around it.

Tickets are sold online on the official booking site and they sell out in peak weeks, especially around Christmas and New Year. We book them for our travellers as soon as dates are fixed. Skiing lessons and equipment hire are easy to arrange in Gulmarg, whether it's your first time on skis or you're coming for the powder.

## Pahalgam and Sonamarg in winter

Pahalgam is quieter in winter than in summer, which is part of its charm. Betaab Valley and Aru look very different under snow, though some approach roads can close after a heavy fall. Sonamarg has become easier to visit in winter since the tunnel near it opened in early 2025, but the Zoji La pass beyond it still shuts in heavy snow, so it's a day out rather than a route onward to Ladakh.

## Why we always keep a spare day

Snow is the reason you go, and it's also the thing that changes plans. Flights into Srinagar get delayed or cancelled after heavy snowfall, and the road up to Gulmarg can close for a few hours while it's cleared. A free day near the end of the trip means a lost day doesn't cost you Gulmarg.

## Things worth saving room for

- **Harissa,** the slow-cooked mutton dish that Srinagar eats for breakfast in winter, sold from old shops in the city before dawn.
- **Kahwa,** saffron and cardamom green tea, which you'll be offered everywhere and will want every hour.
- **A shikara ride on a clear winter afternoon,** with blankets in the boat and the mountains white all round the lake.

Our [Kashmir tour packages](/kashmir-tour-packages) run through the winter, with houseboat or hotel stays in Srinagar and nights in Gulmarg. Send us your dates and we'll tell you honestly what the weather is likely to allow.
`,
  },
  {
    slug: "rajasthan-winter-7-day-itinerary",
    title: "Rajasthan in winter: a relaxed 7-day route through Jaipur, Jodhpur and Udaipur",
    excerpt:
      "November to February is Rajasthan's best season. A seven-day route that doesn't rush, the drive worth breaking at Ranakpur, and when to add Jaisalmer.",
    photo: ["Udaipur", 0],
    categories: ["itineraries", "seasonal"],
    publishedAt: "2026-11-28T09:00:00+05:30",
    body: `
Rajasthan in summer is a test of endurance. In winter it's a pleasure: warm, bright days, cool evenings on rooftop terraces, and forts you can climb at midday without wilting. November to February is the season, and if you only have a week, this is the route we suggest most often.

## The route at a glance

- **Jaipur:** two nights
- **Jodhpur:** two nights
- **Udaipur:** two nights

Seven days, six nights, three cities, and no day spent entirely on the road. You can fly into Jaipur and out of Udaipur, which saves backtracking.

## Days 1 to 3: Jaipur

Arrive, settle in, and spend the evening in the old city bazaars, which come alive after dark. The next morning, go to Amber Fort early. By ten the tour buses arrive and the ramparts fill up. Spend the afternoon at the City Palace and Jantar Mantar, the observatory full of giant stone instruments, and stop at Hawa Mahal on the way back, ideally with the late sun on its pink front.

## Days 3 to 5: Jodhpur

The drive from Jaipur to Jodhpur takes most of a morning. Jodhpur is smaller and easier to walk than Jaipur, and Mehrangarh Fort is the highlight of the whole trip for many people: a fort that rises straight out of the rock, with one of the best-kept museums in India inside it. Give it three hours. Afterwards, walk down through the blue houses of the old city to the clock tower market.

## Day 5: break the drive at Ranakpur

The road from Jodhpur to Udaipur passes Ranakpur, and the Jain temple there is reason enough to take this route. It's carved from white marble, with well over a thousand pillars, and no two are said to be the same. It opens to non-Jain visitors from around midday, so time the drive to arrive after lunch. Leather items aren't allowed inside, and modest dress is expected.

## Days 5 to 7: Udaipur

Udaipur is the city people want to slow down in, so this is where we put the easiest days. The City Palace sits above Lake Pichola, and a boat on the lake in the late afternoon is the classic Udaipur hour. Bagore ki Haveli has a folk dance performance most evenings. If you like to cook, a home cooking class is one of the best ways to spend a morning here.

## Want the desert too?

Jaisalmer adds the dunes and the golden fort, but it's a long way west. Add two or three days if you want it: Jodhpur to Jaisalmer is a full day's drive, and you'll want a night at a desert camp. Bring warm layers. Desert nights in December and January get very cold, close to freezing, even when the afternoon was warm.

## Book early for December

Christmas and New Year are the busiest weeks of the Rajasthan year, and the best heritage hotels in Udaipur and Jaipur fill up months ahead. If your trip falls in the second half of December, the sooner you book, the more choice you have.

Have a look at our [Rajasthan tour packages](/rajasthan-tour-packages) for longer and shorter versions of this route. Every one of them can be changed, so if you'd rather swap a city for Pushkar or Ranthambore, just ask.
`,
  },
  {
    slug: "char-dham-yatra-2027-planning",
    title: "Planning the Char Dham Yatra for 2027: what to do this winter",
    excerpt:
      "The four temples are closed for winter, but the best yatra plans are made now. Opening dates, registration, the Kedarnath trek and helicopter tickets, explained.",
    photo: ["Kedarnath", 0],
    categories: ["pilgrimage"],
    publishedAt: "2026-11-24T09:00:00+05:30",
    body: `
The Char Dham temples have closed for the winter. Snow has settled on Kedarnath, and the deities of all four shrines have been carried down to their winter homes in the valleys below. It might seem an odd time to talk about the yatra. In fact it's the best time to start planning, because the families who get the dates, rooms and helicopter seats they want are usually the ones who planned over the winter.

## When do the temples open in 2027?

The exact dates aren't fixed yet. They're set each year by tradition, and they're announced in stages:

- **Yamunotri and Gangotri** traditionally open on Akshaya Tritiya, which usually falls in late April or early May.
- **Kedarnath's** opening date is announced on Mahashivratri.
- **Badrinath's** opening date is announced on Basant Panchami.

So by late February or early March 2027, all four dates should be known. You don't need to wait for them to start planning, though. Most families know roughly when they can travel, and we can hold a plan around that and fix the exact days once the announcements come.

## Which months are best?

May and June are the busiest months. The weather is good, schools are on holiday, and the crowds are at their largest. July and August are the monsoon, when landslides on the hill roads are common and delays of a day or more are not unusual. We generally advise against those months unless you have plenty of spare time. September and October are quieter, clearer and, for many people, the best time of all, with a chill in the air at Kedarnath and Badrinath.

## Registration is compulsory

Every pilgrim has to register with the Uttarakhand government before the yatra, and the registration is checked along the route. It's free and done online once registration opens in spring. We handle it for everyone travelling with us, but if you're planning on your own, don't leave it until you're in Haridwar.

## The Kedarnath trek and the helicopter

Kedarnath is the one shrine of the four you can't drive to. The walk from Gaurikund is about 16 kilometres uphill, and most people take six to eight hours to reach the top. Ponies, palkis (a chair carried by bearers) and pithus (a basket carried on a porter's back) are all available for those who can't walk it.

The other option is a helicopter from the helipads near Phata, Sersi or Guptkashi. Seats are sold only through the official IRCTC heli-booking website, they open in batches, and they go very quickly. Please be careful here: every year people lose money to fake helicopter booking sites and agents. Book only on the official site, or through an agent you trust who books it there for you.

## The order of the four dhams

The traditional order runs west to east: Yamunotri, then Gangotri, then Kedarnath, then Badrinath. A comfortable full yatra by road from Haridwar takes ten to twelve days. If you're short on time, a [Do Dham Yatra](/do-dham-yatra) to Kedarnath and Badrinath covers the two most visited shrines in about six days.

## What to do this winter

- Decide on a travel window and who's travelling, especially anyone older or with health concerns.
- Get a basic medical check-up if you're over fifty or have heart or breathing conditions. Kedarnath is at about 3,500 metres.
- Start walking regularly if you plan to do the Kedarnath trek on foot. A few weeks of practice makes a real difference.
- Get in touch with us early if you want a helicopter for Kedarnath, so we're ready the moment bookings open.

Have a look at our [Char Dham Yatra packages](/char-dham-yatra) for the full itineraries. Tell us your rough dates and the ages of everyone in your group, and we'll suggest the version that suits you.
`,
  },
];

export const localPosts: BlogPost[] = drafts.map((d) => ({
  id: `local-${d.slug}`,
  title: d.title,
  slug: d.slug,
  excerpt: d.excerpt,
  image: placePhoto(d.photo[0], d.photo[1]),
  categories: d.categories.map((c) => category[c]),
  author: null,
  publishedAt: d.publishedAt,
  body: toBlocks(d.body),
}));
