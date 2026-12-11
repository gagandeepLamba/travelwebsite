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
  relatedPages: string[];
  faqs: { question: string; answer: string }[];
  body: string;
}

const drafts: Draft[] = [
  {
    slug: "rishikesh-first-yoga-retreat-guide",
    relatedPages: ["/yoga-retreat-packages", "/uttarakhand-tour-packages"],
    faqs: [
      { question: "What is the best time for a yoga retreat in Rishikesh?", answer: "February to April and September to November. Summers are hot, the July and August monsoon is very wet, and December and January mornings are cold." },
      { question: "Is a yoga retreat the same as yoga teacher training?", answer: "No. A retreat is a few days to two weeks of practice and rest for any level. Teacher training is an intensive course, usually 200 hours over about four weeks, for people who want to teach." },
      { question: "Can beginners join a yoga retreat in Rishikesh?", answer: "Yes. Most retreats welcome beginners. Tell the school your level before you book so classes can be adjusted." },
    ],
    title: "Your first yoga retreat in Rishikesh: how to choose one",
    excerpt:
      "Hundreds of schools, a dozen styles and very different price tags. How to tell a retreat from teacher training, what a normal day looks like, and the questions worth asking first.",
    photo: ["Rishikesh", 0],
    categories: ["tips"],
    publishedAt: "2026-12-11T09:00:00+05:30",
    body: `
Search for a yoga retreat in Rishikesh and you'll find hundreds of options, all promising peace by the Ganga. Most of them are genuine. The trouble is that they're very different from each other, and the photos all look the same. Here's how we help first-timers narrow it down.

## Retreat or teacher training?

This is the first thing to be clear about, because the two get mixed up all the time.

- **A retreat** runs from a few days to a couple of weeks. You practise once or twice a day, eat well, rest, and have free time to explore. Any level is welcome.
- **Teacher training** is a full course, most often 200 hours over about four weeks, with classes from early morning to evening and exams at the end. It's demanding, and it's meant for people who want to teach or go much deeper.

If you're not sure, start with a retreat. Plenty of people come back for teacher training a year later.

## What a normal day looks like

Most retreats follow a similar rhythm. An early start, usually before seven, with pranayama (breathing practice) and an asana class. Breakfast, then free time or a philosophy talk. Lunch, a rest, and a gentler class in the late afternoon. Many schools finish the day with meditation, or walk you down to the evening Ganga Aarti at Parmarth Niketan or Triveni Ghat.

## Choosing a style

- **Hatha:** slower, holding postures, good for beginners.
- **Ashtanga:** a set sequence, physically demanding, very structured.
- **Vinyasa:** flowing movement linked with breath, energetic.
- **Restorative and yin:** long, supported holds, ideal if you're there to rest.

A good retreat mixes styles across the day. If a school only offers one and it's not the one you want, look elsewhere.

## Where to stay

Most schools are in Tapovan and around Laxman Jhula, on the hillside above the river. It's lively, with cafes and shops. Quieter places are further out, a short drive upstream or across the river. If you want silence, ask how far the school is from the main road.

## Things worth knowing before you go

- Rishikesh is a vegetarian town and alcohol isn't sold in the town itself. Most retreats serve sattvic food: simple, fresh and mildly spiced.
- February to April and September to November are the best months. The monsoon in July and August is heavy, and December and January mornings are cold in unheated halls.
- The International Yoga Festival is held in Rishikesh every March. It's a great week to be there, and a busy one.

## Questions to ask a school

- How many students are in a class, and are beginners taught separately?
- Who are the teachers, and how long have they taught?
- Is the accommodation on site, and is the room shared?
- What exactly is included: meals, airport transfer, excursions, Ayurvedic treatments?

Our [yoga retreat packages](/yoga-retreat-packages) are with schools we know well, from short beginner retreats to full teacher training. Tell us what you're hoping to get from the trip and we'll match you to the right one.
`,
  },
  {
    slug: "kedarnath-helicopter-booking-guide",
    relatedPages: ["/char-dham-yatra", "/do-dham-yatra"],
    faqs: [
      { question: "Where can I book a Kedarnath helicopter ticket?", answer: "Only on the official IRCTC heli-yatra website. Tickets sold anywhere else, by phone or on social media, are very likely to be fake." },
      { question: "Do I need yatra registration to book the Kedarnath helicopter?", answer: "Yes. You need a valid Char Dham yatra registration before you can book a helicopter seat." },
      { question: "What happens if the Kedarnath helicopter is cancelled for weather?", answer: "Flights are often paused in cloud or rain. Keep a spare day in your plan, and have the walk, a pony or a palki as a fallback." },
    ],
    title: "Kedarnath by helicopter: how booking works, and what to do if you miss out",
    excerpt:
      "Helicopter seats to Kedarnath are sold in batches on one official website and vanish in minutes. How the booking works, the scams to avoid, and a plan B that still gets you there.",
    photo: ["Kedarnath", 1],
    categories: ["pilgrimage", "tips"],
    publishedAt: "2026-12-07T09:00:00+05:30",
    body: `
For many families, the helicopter is what makes Kedarnath possible. It turns a long, steep walk into a short flight, which matters a great deal for older parents or anyone with knee or heart trouble. It's also the part of the yatra that causes the most stress, because seats are limited and the booking is unlike anything else you'll do.

## Where the flights go from

Helicopters to Kedarnath fly from a group of helipads in the Kedar valley, mainly around Phata, Sersi and Guptkashi. The flight itself takes only a few minutes. You land a short walk from the temple, have darshan, and fly back the same day, or stay the night at Kedarnath if your ticket and plans allow it.

## How booking works

- **Register for the yatra first.** You need a valid Char Dham registration before you can book a helicopter seat. Registration opens in spring.
- **Book only on the official IRCTC heli-yatra website.** This is the only place tickets are sold. Seats are released in batches for set date ranges, and the dates of each release are announced in advance.
- **Be ready the moment it opens.** Log in early, have every traveller's registration details at hand, and know the dates you want. Popular days go in minutes.

## Please watch out for scams

Every season, pilgrims lose money to fake helicopter websites, social media pages and phone "agents" selling Kedarnath tickets. They often look convincing and show up at the top of search results. If someone offers a guaranteed seat outside the official site, treat it as a scam. A genuine agent will book for you on the official website, in your name, with your registration.

## Weather decides everything

Helicopters fly only in good visibility. Cloud in the valley or rain at Kedarnath can pause flights for hours, sometimes for the whole day. Mornings are usually clearer. Two things help:

- Book the earliest slot you can get.
- Keep a spare day in the Guptkashi area so a lost day doesn't cost you the darshan.

Luggage on the helicopter is strictly limited, and there are weight checks at the helipad. Carry only a small bag with warm clothes, medicines and water.

## If you don't get a seat

You can still get to Kedarnath. The walk from Gaurikund is about 16 km, and you don't have to do it on foot:

- **Pony:** the most common choice, roughly half a day up.
- **Palki:** a chair carried by four bearers, steadier and slower, good for elderly travellers.
- **Pithu:** a basket carried on a porter's back, for children or light adults.

Many families stay the night at Kedarnath and come down the next morning, which makes the day far less tiring.

Our [Char Dham](/char-dham-yatra) and [Do Dham](/do-dham-yatra) packages can be planned with or without the helicopter. We'll prepare your registration and try for seats on the day booking opens, and we always build in a fallback so the trip works either way.
`,
  },
  {
    slug: "char-dham-yatra-cost-explained",
    relatedPages: ["/char-dham-yatra", "/do-dham-yatra"],
    faqs: [
      { question: "Why do Char Dham Yatra package prices vary so much?", answer: "The vehicle, hotel standard, number of days, travel dates, group size and whether a helicopter is included all change the price. Two quotes for the same route can cover very different trips." },
      { question: "How many days does the Char Dham Yatra take?", answer: "A comfortable road trip from Haridwar takes ten to twelve days. Shorter versions are possible but leave little time to rest or absorb weather delays." },
      { question: "What is usually not included in a Char Dham package?", answer: "Ponies, palkis and pithus at Kedarnath and Yamunotri, helicopter tickets unless stated, temple puja fees, lunches, and personal expenses are commonly paid separately." },
    ],
    title: "What a Char Dham Yatra really costs: the choices that change the price",
    excerpt:
      "Two Char Dham quotes for the same dates can be very far apart. Here's what's actually behind the difference, and what to check before comparing prices.",
    photo: ["Badrinath", 0],
    categories: ["pilgrimage"],
    publishedAt: "2026-11-26T09:00:00+05:30",
    body: `
"How much does the Char Dham Yatra cost?" is the question we hear most often, and it's the hardest one to answer in a single number. Not because we're being cagey, but because the same route can be done in very different ways. When two quotes look far apart, it's almost always because they're quoting different trips. Here's what makes the difference.

## The vehicle

This is the single biggest choice after the number of days. A sedan suits two people with light luggage. An SUV like an Innova is more comfortable on the long mountain drives and handles bigger families. A group of eight or more is usually better off in a tempo traveller, which brings the cost per person down a lot. Mountain roads mean long days in the car, so comfort is worth more here than on a city trip.

## The hotels

The yatra route passes through small towns like Barkot, Uttarkashi, Guptkashi and Joshimath. Hotels there are simpler than in a big city, and the good ones are limited and fill up in May and June. "Standard" and "deluxe" can mean very different things from one company to the next, so ask for hotel names, not categories.

## Number of days

A comfortable road yatra from Haridwar takes ten to twelve days. Quotes for much less than that usually mean very long driving days, or no buffer for the landslide delays that are common in the hills. A short quote can look cheaper and turn out more expensive if you lose a day and have to rebook.

## When you travel

May and June are peak season, with school holidays and the biggest crowds. Hotel rates are at their highest. September and October are quieter and usually better value. July and August are the monsoon, which we generally advise against.

## The helicopter

Adding a Kedarnath helicopter changes both the cost and the shape of the trip, since it saves a full day of walking. Helicopter tickets are booked separately on the official website, so check whether a quote includes them or not.

## What's often not in the price

- Ponies, palkis and pithus at Kedarnath and Yamunotri, paid locally at fixed rates.
- Special puja fees at the temples.
- Lunches, which are often left out so you can eat on the way.
- Porters, tips and personal shopping.

None of this is hidden if the quote is clear. The problem is quotes that don't say either way.

## How to compare two quotes

- Check the vehicle, hotel names, and number of nights in each town.
- Ask whether the yatra registration and a helicopter booking attempt are included.
- Ask what happens if a landslide blocks the road for a day.

We'll give you a clear, itemised quote for your group and dates, with nothing left vague. Have a look at our [Char Dham Yatra packages](/char-dham-yatra), or if time is short, the [Do Dham Yatra](/do-dham-yatra) to Kedarnath and Badrinath.
`,
  },
  {
    slug: "best-time-to-visit-kerala",
    relatedPages: ["/kerala-tour-packages"],
    faqs: [
      { question: "What is the best month to visit Kerala?", answer: "October to March is the most comfortable, with December and January the busiest. September is green and quieter as the monsoon eases." },
      { question: "Is it worth visiting Kerala in the monsoon?", answer: "Yes, if you don't mind rain. June to August is the traditional season for Ayurvedic treatments, the landscape is at its greenest and prices are lower." },
      { question: "When is Eravikulam National Park in Munnar closed?", answer: "It usually closes for a few weeks around February and March for the Nilgiri tahr calving season. Exact dates are announced each year." },
    ],
    title: "The best time to visit Kerala, month by month",
    excerpt:
      "Kerala doesn't really have a bad season, just different ones. What each part of the year is like, from the dry winter to the monsoon, and the festivals worth timing a trip around.",
    photo: ["Munnar", 0],
    categories: ["seasonal"],
    publishedAt: "2026-11-22T09:00:00+05:30",
    body: `
Kerala is one of the few places in India we happily send people to almost any time of year. The question isn't so much when it's good as what kind of trip you want. The hills, the backwaters and the beaches each change with the seasons, and so do prices.

## October to March: the main season

This is the dry, comfortable stretch and the time most people visit. Days are warm, nights in Munnar are cool enough for a jacket, and the backwaters are calm. December and January are the busiest months. Christmas and New Year especially push up hotel and houseboat rates, so book early if your trip falls then.

One thing to know: Eravikulam National Park in Munnar, home of the Nilgiri tahr, usually closes for a few weeks around February and March for the calving season.

## April and May: hot and humid

The coast gets properly hot and sticky in April and May. The hills are the place to be: Munnar and Thekkady stay pleasant, and it's a good time for tea estates and spice gardens. Thrissur Pooram, with its huge parade of decorated elephants and fireworks, usually falls in April or May.

## June to August: the monsoon

The southwest monsoon arrives in early June and the state turns a deep, wet green. Some days it rains for hours, beaches are rough and not safe for swimming, and houseboats may not sail on the worst days. It's also the traditional season for Ayurveda, when the cool, damp air is said to help treatments work best, and many centres run their longest programmes. Prices are at their lowest.

In August, the Nehru Trophy snake boat race brings Alleppey to a standstill. If you're in Kerala then, it's worth planning around.

## September: the in-between month

The rain eases, the countryside is still lush, and the crowds haven't arrived yet. Onam, Kerala's harvest festival, often falls in late August or September, with flower carpets outside homes and the big Onam feast, the sadya, served on banana leaves.

## What we suggest

- **First visit, wants everything:** October to March.
- **Ayurveda or a quieter trip:** June to September.
- **Hills and tea country:** almost any time, but April and May are when Munnar is most welcome.

Our [Kerala tour packages](/kerala-tour-packages) run through the year. Tell us your dates and we'll tell you honestly what the weather will be doing.
`,
  },
  {
    slug: "best-time-to-visit-leh-ladakh",
    relatedPages: ["/leh-ladakh-tour-packages", "/himachal-tour-packages"],
    faqs: [
      { question: "What is the best month to visit Ladakh?", answer: "June to September, when the high roads are open and the weather is settled. September is clearer and quieter than the peak of June and July." },
      { question: "Is the Manali–Leh highway open in winter?", answer: "No. It usually opens around late May or June and closes in October or November, depending on snow. Leh can still be reached by air all year." },
      { question: "How many days do I need to acclimatise in Leh?", answer: "Plan at least one full day of complete rest after flying in, and ideally two before going over high passes like Khardung La or Chang La." },
    ],
    title: "The best time to visit Ladakh: a month-by-month guide",
    excerpt:
      "When the roads open, when the crowds come, and what Ladakh is like in the deep cold of winter. A practical guide to picking your month, with the altitude advice we give everyone.",
    photo: ["Pangong Lake", 0],
    categories: ["seasonal"],
    publishedAt: "2026-11-20T09:00:00+05:30",
    body: `
Ladakh has a short summer and a very long winter, and when you go shapes the whole trip. It decides which roads are open, whether Pangong is blue or frozen, and how many other people you'll share the view with. Here's how the year breaks down.

## May: the season opens

Flights to Leh run all year, but May is when the place starts to wake up. Hotels reopen, the passes near Leh are cleared, and the town is still quiet. Snow lingers on the high ground and nights are cold. The overland routes from Srinagar and Manali usually open around May or June, depending on the winter's snow, so don't plan a road trip in early May without checking.

## June and July: peak season

This is when most people come. The roads are open, the weather is warm by day and the lakes are at their most vivid. It's also busy, especially in June, when Indian school holidays bring a lot of travellers. The Hemis festival, with its masked dances at Hemis monastery, falls in June or July depending on the lunar calendar.

Ladakh itself gets very little rain, but the monsoon can still cause landslides on the approach roads through Himachal and Kashmir in July and August.

## August and September: our favourite

The crowds thin out from mid-August, and September is often the clearest month of all, with sharp light and settled weather. Nights are colder, so pack warm layers, and some high roads can close early if snow comes in late September.

## October to April: winter

By October most visitors have gone. The Manali road usually closes for the winter in October or November, and Leh is reached only by air. Winter in Ladakh is extreme: night temperatures fall far below freezing. But it's also when Pangong Lake freezes solid and the Chadar trek on the frozen Zanskar river runs, usually in January and February. It's a trip for prepared, experienced travellers, and we plan winter itineraries very differently.

## Altitude, in any season

Leh sits at about 3,500 metres, and if you fly in, your body hasn't had time to adjust. Whatever month you choose:

- Rest completely on your first day. Don't walk around town, don't climb to the palace.
- Take a second easy day before going over the high passes like Khardung La or Chang La.
- Drink plenty of water and avoid alcohol for the first few days.
- Tell us about any heart, lung or blood pressure conditions before you book.

Permits are needed for Nubra, Pangong and other areas near the border. We arrange them for everyone travelling with us.

Our [Leh Ladakh tour packages](/leh-ladakh-tour-packages) all build in acclimatisation days. If you'd like to drive in through Manali instead of flying, our [Himachal packages](/himachal-tour-packages) can be joined to a Ladakh trip.
`,
  },
  {
    slug: "kerala-houseboat-or-day-cruise",
    relatedPages: ["/kerala-tour-packages"],
    faqs: [
      { question: "Do Kerala houseboats cruise at night?", answer: "No. Houseboats have to stop cruising and moor before dark, so the night is spent tied up at the bank. Most cruise from around midday until late afternoon." },
      { question: "Alleppey or Kumarakom: which is better for a houseboat?", answer: "Alleppey has far more boats, so more choice at every budget, but the main channels get busy. Kumarakom, across Vembanad Lake, is quieter and suits a slower stay." },
      { question: "When is the best time for the Kerala backwaters?", answer: "September to March is the most comfortable. June to August is the monsoon, very green but with heavy rain and some days when boats don't sail." },
    ],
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
    relatedPages: ["/golden-triangle-tour", "/rajasthan-tour-packages"],
    faqs: [
      { question: "How many days do you need for the Golden Triangle?", answer: "Five days is ideal for Delhi, Agra and Jaipur. Four works if you're short on time. Three is possible but most of it is spent on the road." },
      { question: "Is the Taj Mahal open on Fridays?", answer: "No. On Fridays it opens only for prayers at the mosque inside the complex, not for sightseeing. Plan to be in Agra on another day." },
      { question: "What is the best time to do the Golden Triangle?", answer: "October to March. From late December into January, morning fog can delay trains and flights and hide the Taj at sunrise, so keep the plan flexible." },
    ],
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
    relatedPages: ["/kashmir-tour-packages"],
    faqs: [
      { question: "When is there snow in Gulmarg?", answer: "Gulmarg usually has snow cover from December into March, though the amount varies from year to year. January and February are the most reliable months." },
      { question: "Should I book the Gulmarg Gondola in advance?", answer: "Yes, especially around Christmas, New Year and weekends. Tickets are sold online on the official booking site and peak days sell out." },
      { question: "What is Chillai Kalan?", answer: "The coldest forty days of the Kashmiri winter, from 21 December to the end of January, when night temperatures in Srinagar regularly drop below freezing." },
    ],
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
    relatedPages: ["/rajasthan-tour-packages", "/golden-triangle-tour"],
    faqs: [
      { question: "What is the best month to visit Rajasthan?", answer: "November to February. Days are warm and bright and evenings are cool. Late December is the busiest and most expensive period." },
      { question: "Is 7 days enough for Rajasthan?", answer: "Seven days covers Jaipur, Jodhpur and Udaipur at a comfortable pace. Add two or three days if you want Jaisalmer and a night in the desert." },
      { question: "Can non-Jains visit the Ranakpur temple?", answer: "Yes, from around midday. Leather items aren't allowed inside and modest dress is expected." },
    ],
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
    relatedPages: ["/char-dham-yatra", "/do-dham-yatra", "/uttarakhand-tour-packages"],
    faqs: [
      { question: "When will the Char Dham temples open in 2027?", answer: "Yamunotri and Gangotri traditionally open on Akshaya Tritiya, usually late April or early May. Kedarnath's date is announced on Mahashivratri and Badrinath's on Basant Panchami." },
      { question: "Is registration compulsory for the Char Dham Yatra?", answer: "Yes. Every pilgrim must register with the Uttarakhand government before travelling, and registrations are checked on the route." },
      { question: "How long is the Kedarnath trek?", answer: "About 16 km uphill from Gaurikund. Most people take six to eight hours. Ponies, palkis and pithus are available, or you can fly by helicopter." },
    ],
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
  faqs: d.faqs,
  relatedPages: d.relatedPages,
}));
