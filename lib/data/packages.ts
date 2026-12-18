import type { TourPackage } from "@/lib/types";
import { getThemeForSlug } from "@/lib/data/theme-registry";
import { withVerifiedImages } from "@/lib/data/package-images";
import { goldenTrianglePackages } from "@/lib/data/packages/golden-triangle";
import { rajasthanPackages } from "@/lib/data/packages/rajasthan";
import { charDhamPackages } from "@/lib/data/packages/char-dham";
import { doDhamPackages } from "@/lib/data/packages/do-dham";
import { ayodhyaRamayanaPackages } from "@/lib/data/packages/ayodhya-ramayana";
import { kashmirPackages } from "@/lib/data/packages/kashmir";
import { sikkimPackages } from "@/lib/data/packages/sikkim";
import { goaPackages } from "@/lib/data/packages/goa";
import { keralaPackages } from "@/lib/data/packages/kerala";
import { tamilNaduPackages } from "@/lib/data/packages/tamil-nadu";
import { jyotirlingaPackages } from "@/lib/data/packages/jyotirlinga";
import { lehLadakhPackages } from "@/lib/data/packages/leh-ladakh";
import { buddhistCircuitPackages } from "@/lib/data/packages/buddhist-circuit";
import { himachalPackages } from "@/lib/data/packages/himachal";
import { nepalPackages } from "@/lib/data/packages/nepal";
import { uttarakhandPackages } from "@/lib/data/packages/uttarakhand";
import { yogaPackages } from "@/lib/data/packages/yoga";
import { andamanLakshadweepPackages } from "@/lib/data/packages/andaman-lakshadweep";

function img(id: string, alt: string, w = 1600) {
  return { url: `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`, alt };
}

const coreTourPackages: TourPackage[] = [
  {
    slug: "golden-triangle-tour",
    title: "Golden Triangle Tour",
    category: "india-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Delhi", "Agra", "Jaipur"],
    price: { amount: 24999, currency: "INR", unit: "per person" },
    summary:
      "India's most iconic circuit: Delhi's monuments, the Taj Mahal at sunrise, and Jaipur's pink-hued forts and palaces.",
    highlights: [
      "Sunrise visit to the Taj Mahal",
      "Amber Fort elephant/jeep ride",
      "Old & New Delhi heritage walk",
      "Private air-conditioned vehicle throughout",
    ],
    heroImage: img("photo-1564507592333-c60657eea523", "The Taj Mahal at sunrise, Agra"),
    gallery: [
      img("photo-1564507592333-c60657eea523", "Taj Mahal, Agra", 1200),
      img("photo-1477587458883-47145ed94245", "Hawa Mahal, Jaipur", 1200),
      img("photo-1599661046289-e31897846e41", "City Palace, Udaipur-style architecture", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Delhi", description: "You're met at the airport and transferred to your hotel, with the rest of the day free to settle in after the flight. In the evening, your travel expert runs through the week ahead over a welcome briefing, so you know what to expect at each stop." },
      { day: 2, title: "Delhi Sightseeing", description: "Spend the day across Old and New Delhi: Humayun's Tomb and the Qutub Minar in the morning, then India Gate and the government quarter, before ending with a walk through Old Delhi's spice lanes and Chandni Chowk in the late afternoon, when the markets are at their liveliest." },
      { day: 3, title: "Delhi to Agra", description: "Drive down to Agra, arriving with enough time for a sunset visit to Agra Fort — the red-sandstone fortress that was the Mughal seat of power before Delhi, and which offers your first distant view of the Taj Mahal across the river." },
      { day: 4, title: "Taj Mahal Sunrise & Jaipur", description: "Rise early for the Taj Mahal at sunrise, when the marble catches the first light and the crowds are thinnest — the single most-anticipated morning of the trip. Afterwards, set off for Jaipur, breaking the drive at Fatehpur Sikri, Akbar's short-lived Mughal capital, before continuing on." },
      { day: 5, title: "Jaipur Sightseeing", description: "A full day in the Pink City: ride up to Amber Fort by jeep, then take in the City Palace and Hawa Mahal's honeycombed façade, before finishing with free time in Jaipur's bazaars for gems, textiles and block-printed fabric." },
      { day: 6, title: "Departure", description: "After breakfast, transfer to Jaipur or Delhi airport for your onward journey — the trip ends here, but for most travellers this is the itinerary they end up recommending to everyone else." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast", "Private AC vehicle", "English-speaking guide", "All monument entry fees"],
    exclusions: ["Airfare/train fare", "Lunch & dinner", "Personal expenses", "Travel insurance"],
    bestSeason: "October – March",
    featured: true,
  },
  {
    slug: "char-dham-yatra",
    title: "Char Dham Yatra",
    category: "india-tours",
    duration: { nights: 11, days: 12 },
    destinations: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
    price: { amount: 45999, currency: "INR", unit: "per person" },
    summary:
      "Yamunotri, Gangotri, Kedarnath and Badrinath in twelve days from Haridwar. The full Garhwal circuit by road, with the Kedarnath trek or helicopter arranged and drivers who know these mountain roads.",
    highlights: [
      "All four Dhams covered in one circuit",
      "Comfortable hill-station stays",
      "Optional helicopter upgrade for Kedarnath",
      "Experienced Himalayan drivers",
    ],
    heroImage: img("photo-1454496522488-7a8e488e8606", "Himalayan mountain range on the Char Dham route"),
    gallery: [
      img("photo-1454496522488-7a8e488e8606", "Himalayas near Kedarnath", 1200),
      img("photo-1544367567-0f2fcb009e0b", "Prayer flags in the Himalayas", 1200),
      img("photo-1626621341517-bbf3d9990a23", "Mountain valley on the pilgrimage route", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Haridwar/Dehradun", description: "You're met on arrival and transferred to your hotel in Haridwar or Dehradun. In the evening, your tour manager runs through the days ahead — what to pack for altitude, how the darshan queues typically work, and the rough pace of each leg — before you settle in for an early night ahead of the drive to Barkot." },
      { day: 2, title: "Drive to Barkot", description: "Set off early for Barkot, the last major town before the Yamunotri trek-head, with the road climbing steadily through pine forest and terraced hillsides. It's a full day of driving, so the pace is unhurried, with stops for tea and photographs along the Yamuna's course. Overnight in Barkot, ready for tomorrow's early start." },
      { day: 3, title: "Yamunotri Darshan", description: "Drive to Janki Chatti and trek (or take a pony/palki) roughly 6km up to the Yamunotri temple, dedicated to the goddess Yamuna at the source of the river that bears her name. After darshan and a dip in the hot springs by the temple, retrace the trail down and drive on to Uttarkashi for the night." },
      { day: 4, title: "Gangotri Darshan", description: "Drive up to Gangotri, where the temple sits beside the Bhagirathi river amid deodar forest — one of the more accessible of the four shrines, reached by road rather than trek. Take your time at the ghats before the temple, then return to Uttarkashi to rest before the longer push toward Kedarnath begins." },
      { day: 5, title: "Drive to Guptkashi", description: "A long but scenic drive across to Guptkashi, the staging town for Kedarnath, following the Mandakini valley for much of the way. This is your base for the night, with an early start planned for tomorrow's trek or helicopter transfer." },
      { day: 6, title: "Kedarnath Trek/Darshan", description: "From Gaurikund, either trek the roughly 16km trail up to Kedarnath — steep in places, but with tea stalls and pony stations along the way — or take the optional helicopter transfer if you'd rather skip the climb. Darshan at the Kedarnath temple, one of the twelve Jyotirlingas, is a genuinely moving experience against its glacier backdrop, and you overnight near the shrine." },
      { day: 7, title: "Return to Guptkashi", description: "Descend back to Gaurikund at your own pace (or by helicopter) and drive down to Guptkashi. After two demanding days, this is deliberately kept light — a chance to rest, do laundry, and recover before the drive toward Badrinath." },
      { day: 8, title: "Drive to Badrinath", description: "Drive on to Badrinath via Joshimath, with the road tracing the Alaknanda river gorge for much of the route — one of the more dramatic drives of the yatra. Check in to your hotel in Badrinath by evening, with the temple visit planned for the following morning." },
      { day: 9, title: "Badrinath Darshan", description: "Take darshan at the Badrinath temple, dedicated to Lord Vishnu and set beside the Alaknanda with the Neelkanth peak rising behind it. Afterwards, visit the nearby village of Mana — often described as India's last village before the old trade route to Tibet — and see the Vyas Gufa and Bhim Pul before returning to your hotel." },
      { day: 10, title: "Drive to Rudraprayag", description: "Begin the journey home with a drive down to Rudraprayag, at the sacred confluence of the Alaknanda and Mandakini rivers. It's a full but easier day than the outbound legs, retracing the route with fewer stops now that the shrines are behind you." },
      { day: 11, title: "Drive to Haridwar/Rishikesh", description: "Complete the drive back to Haridwar or Rishikesh, arriving in time for the evening Ganga Aarti at Har Ki Pauri — a fitting close to the yatra, with hundreds of oil lamps set adrift on the river as priests chant on the ghats." },
      { day: 12, title: "Departure", description: "After breakfast, transfer to the airport or railway station for your onward journey, with the whole circuit — all four Dhams — now behind you." },
    ],
    inclusions: ["11 nights hotel/guesthouse stay", "Daily breakfast & dinner", "Private vehicle for the full circuit", "All toll & parking charges"],
    exclusions: ["Helicopter tickets (optional upgrade)", "Lunch", "Pony/palki charges", "Personal expenses"],
    bestSeason: "May – June, September – October",
  },
  {
    slug: "royal-rajasthan-tour",
    title: "Royal Rajasthan Tour",
    category: "india-tours",
    duration: { nights: 15, days: 16 },
    destinations: ["Jaipur", "Jodhpur", "Udaipur", "Jaisalmer", "Pushkar"],
    price: { amount: 68999, currency: "INR", unit: "per person" },
    summary:
      "Forts, palaces, desert dunes and lakeside romance. The definitive grand tour of Rajasthan's royal heritage.",
    highlights: [
      "Overnight desert camp in Jaisalmer",
      "Boat ride on Lake Pichola, Udaipur",
      "Mehrangarh Fort, Jodhpur",
      "Camel safari at sunset",
    ],
    heroImage: img("photo-1477587458883-47145ed94245", "Hawa Mahal, the Palace of Winds, Jaipur"),
    gallery: [
      img("photo-1599661046289-e31897846e41", "Lakeside palace, Udaipur", 1200),
      img("photo-1547234935-80c7145ec969", "Desert dunes near Jaisalmer", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Jaipur", description: "You're welcomed on arrival and transferred to your hotel, with the evening set aside for a cultural welcome at Chokhi Dhani — a recreated Rajasthani village with folk dance, puppet shows and a traditional thali dinner served on the floor." },
      { day: 2, title: "Jaipur Sightseeing", description: "Start with a jeep or elephant ride up to Amber Fort, then spend the rest of the day at the City Palace and the Jantar Mantar observatory, Jai Singh II's collection of giant stone astronomical instruments — still functional and genuinely striking to see in person." },
      { day: 3, title: "Jaipur Heritage & Bazaars", description: "Head up to the Nahargarh Fort viewpoint for a panoramic view over the Pink City, timed for sunset when the sandstone glows gold. Afterwards, browse the bazaars of Johari and Bapu Bazaar for gems, block-printed textiles and traditional jootis." },
      { day: 4, title: "Jaipur to Pushkar", description: "Drive to Pushkar via Ajmer, stopping at the Dargah Sharif of Khwaja Moinuddin Chishti — one of India's most revered Sufi shrines, visited by pilgrims of every faith. Continue on to Pushkar, checking in with the afternoon free." },
      { day: 5, title: "Pushkar Sightseeing", description: "Walk the 52 ghats that ring Pushkar Lake, considered one of Hinduism's most sacred bodies of water, then visit the rare Brahma Temple — one of the only temples in India dedicated to the creator god. The evening is free to browse the bazaar's silver jewellery and textile stalls." },
      { day: 6, title: "Pushkar to Jodhpur", description: "Drive on to Jodhpur, the Blue City, with the imposing silhouette of Mehrangarh Fort visible from the road long before you arrive. Check in and rest, with a full day of sightseeing planned for tomorrow." },
      { day: 7, title: "Jodhpur Sightseeing", description: "Spend the morning at Mehrangarh Fort, one of India's largest and best-preserved forts, then visit Jaswant Thada, a marble cenotaph often called the \"Taj Mahal of Marwar.\" In the afternoon, walk the blue-washed lanes of the old city, where the colour was traditionally used to mark Brahmin households." },
      { day: 8, title: "Jodhpur to Jaisalmer", description: "A scenic drive west into the Thar Desert, with the landscape thinning out into golden dunes as you approach Jaisalmer — the fort city sometimes called the \"Golden City\" for the honey-coloured sandstone its buildings are carved from." },
      { day: 9, title: "Jaisalmer Fort & Desert Camp", description: "Explore Jaisalmer Fort's still-inhabited old town and its carved havelis, then head out into the dunes in the late afternoon for a camel safari at sunset. Overnight at a desert camp, with folk music and a barbecue dinner under the stars." },
      { day: 10, title: "Jaisalmer to Udaipur", description: "The longest drive of the trip, crossing from the desert into Rajasthan's lake country. Breaks are built in along the way, and the changing landscape — from dunes to scrubland to the hills around Udaipur — makes the day pass quickly." },
      { day: 11, title: "Udaipur Sightseeing", description: "Spend the day at the City Palace complex overlooking Lake Pichola, then take a boat ride across the lake for the classic view of the Taj Lake Palace and the City Palace's façade. Round off the afternoon at Saheliyon Ki Bari, a garden of fountains built for the ladies of the royal court." },
      { day: 12, title: "Kumbhalgarh Fort Excursion", description: "A full-day trip out to Kumbhalgarh, whose 36km perimeter wall is second in length only to the Great Wall of China — it's said the wall is wide enough for eight horses to ride abreast. Explore the fort's temples and palace ruins before the drive back to Udaipur in the evening." },
      { day: 13, title: "Udaipur Leisure Day", description: "A free day to slow down: shop for miniature paintings and silver jewellery, join an optional Rajasthani cooking class, or simply relax lakeside with the City Palace as a backdrop." },
      { day: 14, title: "Udaipur Local Villages", description: "Visit Shilpgram, a living crafts village where artisans from Rajasthan, Gujarat and Goa demonstrate pottery, weaving and folk performance, then continue to the marble quarries near Eklingji — the source of much of the stone used across the city's palaces." },
      { day: 15, title: "Leisure Day, Udaipur", description: "A final free day before departure — pack in any last shopping, book a spa afternoon, or simply enjoy the lake views one more time." },
      { day: 16, title: "Departure", description: "Transfer to Udaipur airport for your onward journey, bringing this 16-day circuit of Rajasthan's royal heritage to a close." },
    ],
    inclusions: ["15 nights heritage/hotel stay", "Daily breakfast", "Private AC vehicle throughout", "Desert camp with cultural evening", "All sightseeing entry fees"],
    exclusions: ["Airfare", "Lunch & dinner (except camp)", "Camera fees at monuments", "Tips & personal expenses"],
    bestSeason: "October – March",
    featured: true,
  },
  {
    slug: "kerala-backwaters-escape",
    title: "Kerala Backwaters Escape",
    category: "india-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Kochi", "Munnar", "Alleppey", "Kumarakom"],
    price: { amount: 32999, currency: "INR", unit: "per person" },
    summary:
      "Misty tea gardens, houseboat cruises and swaying palms: God's Own Country at its most relaxing.",
    highlights: [
      "Overnight private houseboat in Alleppey",
      "Munnar tea plantation walk",
      "Kathakali performance in Kochi",
      "Ayurvedic spa session",
    ],
    heroImage: img("photo-1593693411515-c20261bcad6e", "Traditional houseboat on Kerala's backwaters"),
    gallery: [
      img("photo-1593693411515-c20261bcad6e", "Kerala backwaters houseboat", 1200),
      img("photo-1602216056096-3b40cc0c9944", "Palm-lined backwater canal, Kerala", 1200),
      img("photo-1590050752117-238cb0fb12b1", "Canoe on a palm-fringed canal, Kerala", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Kochi", description: "On arrival, transfer to your hotel and spend the afternoon on a heritage walk through Fort Kochi — Chinese fishing nets, colonial-era churches and spice-trade warehouses all within walking distance. In the evening, watch a live Kathakali performance, with dancers' elaborate face-painting done in view of the audience beforehand." },
      { day: 2, title: "Kochi to Munnar", description: "Drive up into the hills toward Munnar, with the route winding through spice plantations and waterfalls as the air cools and the elevation climbs. Check in to your hotel with the evening free to enjoy the cooler hill-station climate." },
      { day: 3, title: "Munnar Sightseeing", description: "Spend the day among Munnar's tea gardens: visit a Tea Museum to see how the leaf is processed, then head to Eravikulam National Park, home to the endangered Nilgiri tahr, before stopping at the viewpoints that overlook the rolling plantations." },
      { day: 4, title: "Munnar to Alleppey", description: "Drive down from the hills to Alleppey, timed to arrive by evening so you can check straight into your private houseboat and begin the backwater cruise as the light turns golden over the water." },
      { day: 5, title: "Houseboat Cruise", description: "Wake up on the water and spend the morning cruising Alleppey's backwater canals, passing coconut groves, paddy fields and villages that are only reachable by boat. Disembark by early afternoon and transfer to Kumarakom for the night." },
      { day: 6, title: "Kumarakom Leisure", description: "A relaxed day in Kumarakom, with an optional traditional Ayurvedic massage or a cycling tour through the surrounding backwater villages — a good way to see rural Kerala at a slower pace before the trip winds down." },
      { day: 7, title: "Departure", description: "Transfer to Kochi airport for your onward journey, bringing the backwaters trip to a close." },
    ],
    inclusions: ["6 nights stay incl. 1 night houseboat", "Daily breakfast", "AC vehicle for transfers", "Kathakali show tickets"],
    exclusions: ["Airfare", "Lunch & dinner (except houseboat)", "Spa treatments", "Personal expenses"],
    bestSeason: "September – March",
    featured: true,
  },
  {
    slug: "goa-beach-getaway",
    title: "Goa Beach Getaway",
    category: "india-tours",
    duration: { nights: 4, days: 5 },
    destinations: ["North Goa", "South Goa"],
    price: { amount: 18999, currency: "INR", unit: "per person" },
    summary: "Sun, sand and Portuguese heritage. A laid-back coastal break for beach lovers and nightlife alike.",
    highlights: ["Beach-facing resort stay", "Old Goa churches heritage tour", "Sunset cruise on the Mandovi", "Free day for water sports"],
    heroImage: img("photo-1512343879784-a960bf40e7f2", "Palm-fringed beach in Goa"),
    gallery: [
      img("photo-1512343879784-a960bf40e7f2", "Goa beach at sunset", 1200),
      img("photo-1548574505-5e239809ee19", "Coastal shoreline, Goa", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Goa", description: "On arrival, transfer straight to your beach resort and spend the rest of the day settling in — the itinerary proper starts tomorrow, so today is simply about unwinding by the sand." },
      { day: 2, title: "North Goa Tour", description: "Explore North Goa's coastline: the 17th-century Portuguese ramparts of Fort Aguada in the morning, then an afternoon on Baga and Calangute beaches, with a stop at the Anjuna flea market if your dates line up with a Wednesday (seasonal)." },
      { day: 3, title: "South Goa & Old Goa", description: "Visit Old Goa's UNESCO-listed churches — the Basilica of Bom Jesus and Se Cathedral — before heading south for the afternoon to the quieter, less-crowded beaches around Colva and Palolem." },
      { day: 4, title: "Leisure / Sunset Cruise", description: "A free day to do as little or as much as you like — sleep in, try water sports, or simply stay on the beach. In the evening, an optional sunset cruise on the Mandovi River comes with live music and a good view of the coastline lighting up at dusk." },
      { day: 5, title: "Departure", description: "Transfer to Goa airport for your onward journey, with a last morning free to squeeze in a final swim." },
    ],
    inclusions: ["4 nights beach resort stay", "Daily breakfast", "Airport transfers", "Sightseeing as per itinerary"],
    exclusions: ["Airfare", "Water sports charges", "Lunch & dinner", "Personal expenses"],
    bestSeason: "November – February",
  },
  {
    slug: "ladakh-adventure-trail",
    title: "Ladakh Adventure Trail",
    category: "india-tours",
    duration: { nights: 7, days: 8 },
    destinations: ["Leh", "Nubra Valley", "Pangong Lake"],
    price: { amount: 39999, currency: "INR", unit: "per person" },
    summary: "High-altitude monasteries, moon-like landscapes and the impossibly blue Pangong Lake.",
    highlights: ["Khardung La. One of the world's highest motorable passes", "Overnight camp by Pangong Lake", "Nubra Valley double-hump camel ride", "Monastery visits at Thiksey & Hemis"],
    heroImage: img("photo-1626621341517-bbf3d9990a23", "Mountain lake and peaks in Ladakh"),
    gallery: [
      img("photo-1626621341517-bbf3d9990a23", "Ladakh valley landscape", 1200),
      img("photo-1454496522488-7a8e488e8606", "High-altitude Himalayan range", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Leh", description: "Leh sits at around 3,500 metres, so today is deliberately kept light — transfer to your hotel and rest, with only a gentle walk through the local market if you're feeling up to it. Acclimatising properly on day one significantly lowers the risk of altitude sickness later in the trip." },
      { day: 2, title: "Leh Local Sightseeing", description: "A gentle sightseeing day within Leh itself: the whitewashed Shanti Stupa for a panoramic view over the town, Leh Palace's nine-storey ruins, and the main bazaar for apricots, pashmina and local handicrafts." },
      { day: 3, title: "Leh to Nubra Valley", description: "Cross Khardung La, one of the world's highest motorable passes, en route to Nubra Valley. In Hunder, ride a double-humped Bactrian camel across the sand dunes — a species found almost nowhere else in India — before settling into your camp for the night." },
      { day: 4, title: "Nubra to Pangong Lake", description: "Drive from Nubra to Pangong Lake, crossing high passes with views that shift from desert-brown to the lake's improbable blue as you descend toward the shore. Overnight camp beside the water, with the colours changing again at dusk and dawn." },
      { day: 5, title: "Pangong to Leh", description: "Return drive to Leh over Chang La, with the afternoon free once you're back — a good chance to rest after two demanding days at altitude, or to explore any part of Leh you missed on day two." },
      { day: 6, title: "Monastery Circuit", description: "Visit three of Ladakh's most significant monasteries: Thiksey, whose tiered architecture is often compared to the Potala Palace; Hemis, hidden in a gorge and home to Ladakh's largest monastic festival; and Shey, once the summer capital of the old Ladakh kings." },
      { day: 7, title: "Leisure Day", description: "A free day to rest, or add on an optional excursion to Magnetic Hill — where vehicles appear to roll uphill — and the Sangam viewpoint, where the Indus and Zanskar rivers meet in a striking line of contrasting colours." },
      { day: 8, title: "Departure", description: "Transfer to Leh airport for your onward journey, with the high passes, lakes and monasteries of the past week behind you." },
    ],
    inclusions: ["7 nights hotel/camp stay", "Daily breakfast & dinner", "Inner line permits", "Oxygen support on request"],
    exclusions: ["Airfare", "Lunch", "Adventure activity charges", "Personal expenses"],
    bestSeason: "June – September",
  },
  {
    slug: "palace-on-wheels",
    title: "Palace on Wheels",
    category: "luxury-trains",
    duration: { nights: 7, days: 8 },
    destinations: ["Delhi", "Jaipur", "Jaisalmer", "Jodhpur", "Udaipur", "Bharatpur", "Agra"],
    price: { amount: 189999, currency: "INR", unit: "per person" },
    summary: "India's most legendary luxury train: royal cabins, onboard fine dining and a week of Rajasthan's grandest sights.",
    highlights: ["Ex-maharaja saloon-inspired cabins", "Onboard restaurant & lounge bar", "Spa car with Ayurvedic treatments", "All sightseeing across 6 destinations"],
    heroImage: img("photo-1599661046289-e31897846e41", "Amber Fort, part of the royal Rajasthan heritage behind the Palace on Wheels"),
    gallery: [
      img("photo-1599661046289-e31897846e41", "Amber Fort, Rajasthan", 1200),
      img("photo-1564507592333-c60657eea523", "The Taj Mahal, one of the journey's stops", 1200),
      img("photo-1477587458883-47145ed94245", "Rajasthan palace en route", 1200),
    ],
    itinerary: [
      { day: 1, title: "Board in Delhi", description: "Board the Palace on Wheels at Delhi Safdarjung station in the evening, where a traditional welcome with garlands and a tikka ceremony sets the tone before the train pulls out overnight toward Jaipur." },
      { day: 2, title: "Jaipur", description: "Wake up in Jaipur and spend the day at Amber Fort, the City Palace and the local bazaars, before returning to the train for dinner as it departs for Jaisalmer overnight." },
      { day: 3, title: "Jaisalmer", description: "Explore the still-inhabited fort and carved havelis of the Golden City, its sandstone glowing amber in the desert light, before an evening departure toward Jodhpur." },
      { day: 4, title: "Jodhpur", description: "Spend the day at Mehrangarh Fort, towering over the Blue City below, then walk the indigo-washed lanes of the old town before the train continues on to Udaipur overnight." },
      { day: 5, title: "Udaipur", description: "Visit the City Palace overlooking Lake Pichola and take a boat ride across the water for the classic view of the Taj Lake Palace, before the train departs for Bharatpur." },
      { day: 6, title: "Bharatpur", description: "A change of pace with a nature walk through Keoladeo National Park, a former royal hunting ground turned UNESCO-listed bird sanctuary, home to hundreds of resident and migratory species." },
      { day: 7, title: "Agra", description: "Spend the day in Agra with a sunset visit to the Taj Mahal, timed so the marble catches the last light of the day, before the train makes its final overnight run back to Delhi." },
      { day: 8, title: "Return to Delhi", description: "Disembark after breakfast in Delhi, bringing a week aboard India's most storied luxury train — and six of Rajasthan's grandest sights — to a close." },
    ],
    inclusions: ["7 nights onboard luxury cabin", "All meals onboard", "All sightseeing & entry fees", "Onboard spa access"],
    exclusions: ["Airfare to/from Delhi", "Alcoholic beverages", "Travel insurance", "Personal expenses"],
    bestSeason: "September – April",
    featured: true,
  },
  {
    slug: "yoga-teacher-training-rishikesh",
    title: "Yoga Teacher Training: Rishikesh",
    category: "yoga-retreats",
    duration: { nights: 14, days: 15 },
    destinations: ["Rishikesh"],
    price: { amount: 54999, currency: "INR", unit: "per person" },
    summary: "A certified 200-hour Yoga Teacher Training by the banks of the Ganga, in the world's yoga capital.",
    highlights: ["Yoga Alliance certified 200-hr YTT", "Daily Hatha & Ashtanga sessions", "Meditation & pranayama workshops", "Ganga Aarti & Himalayan excursions"],
    heroImage: img("photo-1544367567-0f2fcb009e0b", "Yoga session overlooking the Ganga in Rishikesh"),
    gallery: [
      img("photo-1544367567-0f2fcb009e0b", "Yoga by the Ganga, Rishikesh", 1200),
      img("photo-1454496522488-7a8e488e8606", "Himalayan foothills near Rishikesh", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrival & Orientation", description: "Arrive in Rishikesh and check in to your ashram-style accommodation on the banks of the Ganga. In the evening, meet your fellow trainees and lead teachers for an orientation session covering the course structure, daily schedule and what to expect over the next two weeks." },
      { day: 2, title: "Foundations", description: "The course begins in earnest with an introduction to yoga philosophy — the eight limbs of Patanjali's Yoga Sutras — alongside your first structured asana sessions, building the foundational alignment and breathing habits the rest of the training builds on." },
      { day: 3, title: "Daily Practice Begins", description: "From here, each day follows a consistent rhythm: pre-dawn pranayama and meditation, a morning asana practice, anatomy and philosophy lectures through the day, and an evening session — with the routine designed to build steadily in both technical skill and personal practice depth." },
      { day: 7, title: "Midpoint Excursion", description: "At the week's midpoint, the course pauses for a group trek to a nearby waterfall in the hills above Rishikesh, followed by a free afternoon — a deliberate break to rest the body before the more demanding teaching-focused stretch of the programme." },
      { day: 10, title: "Teaching Practicum", description: "Supervised teaching practice begins: each trainee leads short segments of a real class under the guidance of senior teachers, who give direct, individual feedback on cueing, sequencing and adjustments — the part of the course most people say builds their confidence fastest." },
      { day: 14, title: "Certification", description: "The course closes with a final written and practical assessment, covering asana, anatomy and teaching methodology, followed that evening by a certification ceremony and Yoga Alliance-recognised 200-hour diploma presentation." },
      { day: 15, title: "Departure", description: "Check out after breakfast and transfer to Dehradun or Haridwar for your onward journey, certification in hand." },
    ],
    inclusions: ["14 nights ashram-style accommodation", "3 vegetarian meals daily", "Course material & certification", "Weekend excursions"],
    exclusions: ["Airfare", "Personal expenses", "Optional spa treatments"],
    bestSeason: "Year-round (best Sept – April)",
    featured: true,
  },
  {
    slug: "kerala-honeymoon-special",
    title: "Kerala Honeymoon Special",
    category: "honeymoon",
    duration: { nights: 5, days: 6 },
    destinations: ["Munnar", "Thekkady", "Alleppey"],
    price: { amount: 36999, currency: "INR", unit: "per couple" },
    summary: "Candlelight houseboat dinners, private plantation walks and misty mountain mornings for newlyweds.",
    highlights: ["Private candlelight dinner on houseboat", "Couple's Ayurvedic spa session", "Romantic room décor on arrival", "Spice plantation walk in Thekkady"],
    heroImage: img("photo-1520250497591-112f2f40a3f4", "Romantic sunset over water, Kerala"),
    gallery: [
      img("photo-1520250497591-112f2f40a3f4", "Couple watching sunset, Kerala backwaters", 1200),
      img("photo-1593693411515-c20261bcad6e", "Private houseboat, Kerala", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Kochi to Munnar", description: "Fly into Kochi and drive straight up into the hills toward Munnar, with spice plantations and waterfalls lining the route. Your room is decorated for the occasion on arrival, with the evening free to settle in together after the journey." },
      { day: 2, title: "Munnar Sightseeing", description: "Spend the day among Munnar's mist-covered tea gardens and viewpoints — favourite spots for couple photography — with time built in to simply enjoy the cooler hill-station air together rather than rushing between sights." },
      { day: 3, title: "Munnar to Thekkady", description: "Drive on to Thekkady, stopping for a walk through a working spice plantation to see cardamom, pepper and cinnamon growing at close range. An optional boat ride on Periyar Lake in the afternoon offers a chance to spot wildlife from the water." },
      { day: 4, title: "Thekkady to Alleppey", description: "Continue to Alleppey, timed to arrive by evening so you can check straight into your private houseboat and watch the backwaters turn gold at sunset from your own deck." },
      { day: 5, title: "Houseboat Cruise", description: "Cruise the backwaters through the day, passing coconut groves and canal-side villages, with a private candlelit dinner served onboard as evening falls — one of the most-remembered nights of the whole trip." },
      { day: 6, title: "Departure", description: "Disembark after breakfast and transfer to Kochi airport for your onward journey." },
    ],
    inclusions: ["5 nights stay incl. 1 night private houseboat", "Daily breakfast", "One candlelight dinner", "Couple's spa session"],
    exclusions: ["Airfare", "Lunch & dinner (except mentioned)", "Personal expenses"],
    bestSeason: "September – March",
  },
  {
    slug: "dubai-city-lights",
    title: "Dubai City Lights",
    category: "international-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Dubai", "Abu Dhabi"],
    price: { amount: 64999, currency: "INR", unit: "per person" },
    summary: "Dubai and Abu Dhabi in one trip: a dune drive and desert camp dinner, the Burj Khalifa at sunset, and the Sheikh Zayed Grand Mosque.",
    highlights: ["Burj Khalifa 'At the Top' entry", "Evening desert safari with BBQ dinner", "Abu Dhabi city tour incl. Sheikh Zayed Mosque", "Dhow cruise dinner on Dubai Marina"],
    heroImage: img("photo-1512453979798-5ea266f8880c", "Dubai skyline at dusk"),
    gallery: [
      img("photo-1512453979798-5ea266f8880c", "Dubai skyscrapers", 1200),
      img("photo-1547234935-80c7145ec969", "Desert dunes near Dubai", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Dubai", description: "On arrival, transfer to your hotel with the rest of the day free to settle in — a good chance to acclimatise to the heat before the itinerary starts properly tomorrow." },
      { day: 2, title: "Dubai City Tour", description: "Ride to the top of the Burj Khalifa, the world's tallest building, for views across the city, then spend the afternoon at Dubai Mall before winding down with the evening on Jumeirah Beach as the Burj Al Arab lights up along the coast." },
      { day: 3, title: "Desert Safari", description: "Head into the desert by 4x4 for an afternoon of dune bashing, followed by a camel ride and a Bedouin-style camp evening with a BBQ dinner, henna painting and live Tanoura and belly-dance performances under the stars." },
      { day: 4, title: "Abu Dhabi Day Trip", description: "A day trip to Abu Dhabi, starting at the Sheikh Zayed Grand Mosque — one of the largest in the world, with room for over 40,000 worshippers — followed by an optional visit to the Louvre Abu Dhabi and a scenic drive along the corniche before returning to Dubai." },
      { day: 5, title: "Marina Cruise & Shopping", description: "Free time in the morning at Dubai Marina or the traditional gold and spice souks, followed by an evening dhow cruise dinner along the water, with the skyline lit up on both sides of the creek." },
      { day: 6, title: "Departure", description: "Transfer to Dubai International Airport for your onward journey." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast", "Desert safari with dinner", "Dhow cruise dinner", "Burj Khalifa tickets"],
    exclusions: ["International airfare", "UAE visa", "Lunch", "Personal expenses"],
    bestSeason: "November – March",
    featured: true,
  },
  {
    slug: "thailand-island-hopper",
    title: "Thailand Island Hopper",
    category: "international-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Bangkok", "Pattaya", "Phuket"],
    price: { amount: 54999, currency: "INR", unit: "per person" },
    summary: "Glittering temples, buzzing night markets and turquoise island beaches across Thailand's best cities.",
    highlights: ["Phi Phi Island speedboat tour", "Coral Island watersports day", "Bangkok temple & river cruise", "Alcazar cabaret show, Pattaya"],
    heroImage: img("photo-1528181304800-259b08848526", "Thai temple architecture"),
    gallery: [
      img("photo-1528181304800-259b08848526", "Temple in Bangkok", 1200),
      img("photo-1552465011-b4e21bf6e79a", "Railay Beach, Thailand", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Bangkok", description: "On arrival, transfer to your hotel and settle in before an evening river cruise dinner along the Chao Phraya, with the city's temples and skyline lit up as you glide past." },
      { day: 2, title: "Bangkok City Tour", description: "Visit the Grand Palace complex and Wat Arun, the Temple of Dawn, in the morning, then spend the afternoon browsing Bangkok's markets — from fresh produce stalls to street-food alleys — before an evening free to explore on your own." },
      { day: 3, title: "Bangkok to Pattaya", description: "Transfer to Pattaya by road, checking in with the afternoon free to relax by the beach, before an evening at the Alcazar cabaret show, one of Thailand's most famous stage productions." },
      { day: 4, title: "Coral Island", description: "A speedboat day trip out to Coral Island, with the day built around watersports and beach time on some of the clearest water near Pattaya — parasailing and snorkelling are popular add-ons if you'd like to try them." },
      { day: 5, title: "Pattaya to Phuket", description: "A short domestic flight takes you from Pattaya to Phuket, with the rest of the day free to check in and get your first look at the island's beaches before tomorrow's island-hopping trip." },
      { day: 6, title: "Phi Phi Islands", description: "A full-day speedboat tour to the Phi Phi Islands, including Maya Bay, taking in limestone cliffs, coral reefs and some of Thailand's most photographed coastline before returning to Phuket in the evening." },
      { day: 7, title: "Departure", description: "Transfer to Phuket airport for your onward journey." },
    ],
    inclusions: ["6 nights hotel stay", "Daily breakfast", "Island tours as listed", "Domestic flight Pattaya–Phuket"],
    exclusions: ["International airfare", "Thailand visa/eTA", "Lunch & dinner", "Personal expenses"],
    bestSeason: "November – February",
  },
  {
    slug: "singapore-family-fun",
    title: "Singapore Family Fun",
    category: "international-tours",
    duration: { nights: 4, days: 5 },
    destinations: ["Singapore"],
    price: { amount: 74999, currency: "INR", unit: "per person" },
    summary: "Universal Studios thrills, Gardens by the Bay light shows and a skyline built for families.",
    highlights: ["Universal Studios Singapore full-day pass", "Gardens by the Bay + Cloud Forest", "Night Safari at Singapore Zoo", "Sentosa Island day"],
    heroImage: img("photo-1525625293386-3f8f99389edd", "Marina Bay skyline, Singapore"),
    gallery: [
      img("photo-1525625293386-3f8f99389edd", "Singapore Marina Bay", 1200),
      img("photo-1565967511849-76a60a516170", "Marina Bay at night, Singapore", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Singapore", description: "On arrival, transfer to your hotel and unwind before an evening stroll around Clarke Quay, with its riverside restaurants and bars lit up along the water — an easy first taste of the city." },
      { day: 2, title: "Sentosa Island", description: "A full day at Universal Studios Singapore on Sentosa Island, with rides spanning Jurassic Park, Transformers and Minion Land — enough to keep the whole family entertained from morning to evening." },
      { day: 3, title: "City & Gardens", description: "A city tour taking in Merlion Park and the colonial district, followed by an evening at Gardens by the Bay, timed for the Supertree Grove's light-and-sound show after dark." },
      { day: 4, title: "Night Safari", description: "A free morning to rest or explore on your own, before an evening at the Singapore Zoo's Night Safari — the world's first nocturnal wildlife park, with trams and walking trails through recreated habitats." },
      { day: 5, title: "Departure", description: "Transfer to Changi Airport for your onward journey." },
    ],
    inclusions: ["4 nights hotel stay", "Daily breakfast", "Universal Studios tickets", "Night Safari tickets"],
    exclusions: ["International airfare", "Singapore visa", "Lunch & dinner", "Personal expenses"],
    bestSeason: "Year-round",
  },
  {
    slug: "mauritius-honeymoon-bliss",
    title: "Mauritius Honeymoon Bliss",
    category: "international-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Port Louis", "Grand Baie"],
    price: { amount: 99999, currency: "INR", unit: "per couple" },
    summary: "Turquoise lagoons, private beach dinners and catamaran sunsets on the Indian Ocean's most romantic isle.",
    highlights: ["Beachfront resort with private balcony", "Catamaran cruise with lunch", "Couple's spa experience", "Chamarel & Black River excursion"],
    heroImage: img("photo-1573843981267-be1999ff37cd", "Overwater villas on a turquoise lagoon, Mauritius"),
    gallery: [
      img("photo-1573843981267-be1999ff37cd", "Mauritius beach lagoon", 1200),
      img("photo-1512343879784-a960bf40e7f2", "Tropical coastline, Mauritius", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Mauritius", description: "On arrival, transfer to your beachfront resort, where your room is decorated for the occasion — the rest of the day is free to settle in and watch your first sunset over the lagoon together." },
      { day: 2, title: "Port Louis City Tour", description: "A city tour of Port Louis, taking in the Central Market for local spices and produce, the waterfront, and a stop at the colonial-era Champ de Mars racecourse before returning to the resort for the afternoon." },
      { day: 3, title: "Catamaran Cruise", description: "A full-day catamaran cruise along the coast, with lunch served onboard and stops for snorkelling over Mauritius's coral reefs — one of the most relaxed, scenic days of the whole trip." },
      { day: 4, title: "Chamarel & Black River", description: "Visit the Seven Coloured Earths at Chamarel, a geological curiosity of naturally striped sand dunes, then continue through Black River Gorges for waterfall and viewpoint stops overlooking the island's forested interior." },
      { day: 5, title: "Leisure & Spa", description: "A free beach day to enjoy the resort at your own pace, rounded off with a couple's spa session — a good way to unwind before the flight home." },
      { day: 6, title: "Departure", description: "Transfer to SSR International Airport for your onward journey." },
    ],
    inclusions: ["5 nights beachfront resort", "Daily breakfast", "Catamaran cruise with lunch", "Couple's spa session"],
    exclusions: ["International airfare", "Mauritius visa (on arrival, subject to eligibility)", "Lunch & dinner (except mentioned)", "Personal expenses"],
    bestSeason: "May – December",
  },
  {
    slug: "malaysia-truly-asia",
    title: "Malaysia Truly Asia",
    category: "international-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Kuala Lumpur", "Genting Highlands", "Langkawi"],
    price: { amount: 58999, currency: "INR", unit: "per person" },
    summary: "Twin Towers skylines, cool highland casinos and island beaches: Malaysia's best in one easy loop.",
    highlights: ["Petronas Towers 86th-floor observation deck", "Genting Highlands cable car & theme park", "Langkawi Sky Bridge", "Island-hopping boat tour"],
    heroImage: img("photo-1596422846543-75c6fc197f07", "Petronas Towers, Kuala Lumpur"),
    gallery: [
      img("photo-1596422846543-75c6fc197f07", "Kuala Lumpur skyline", 1200),
      img("photo-1548574505-5e239809ee19", "Langkawi coastline, Malaysia", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Kuala Lumpur", description: "On arrival, transfer to your hotel and spend the evening at Bukit Bintang, KL's shopping and nightlife district, for an easy introduction to the city." },
      { day: 2, title: "KL City Tour", description: "Visit the Petronas Towers observation deck for views across the skyline, walk through KLCC Park at their base, then head out to the Batu Caves — a limestone hill temple complex reached by a steep, colourful flight of stairs guarded by a giant golden statue." },
      { day: 3, title: "Genting Highlands", description: "A day trip up to Genting Highlands, riding the cable car through cloud forest to the hilltop resort, with a theme park and cooler mountain air offering a change of pace from the city below." },
      { day: 4, title: "Fly to Langkawi", description: "A short domestic flight to Langkawi, with the rest of the day free to check in and settle into beach mode after the busier days in KL and Genting." },
      { day: 5, title: "Langkawi Island Tour", description: "Cross the Langkawi Sky Bridge, a curved pedestrian bridge suspended over the rainforest canopy, then spend the afternoon on an island-hopping boat tour to nearby islands and lagoons." },
      { day: 6, title: "Departure", description: "Transfer to Langkawi or KL airport for your onward journey." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast", "Genting cable car & theme park tickets", "Domestic flight KL–Langkawi"],
    exclusions: ["International airfare", "Malaysia visa/eNTRI", "Lunch & dinner", "Personal expenses"],
    bestSeason: "Year-round (avoid Nov monsoon)",
  },
  {
    slug: "kashmir-tour",
    title: "Kashmir Tour",
    category: "india-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Srinagar", "Gulmarg", "Pahalgam", "Sonmarg"],
    price: { amount: 34999, currency: "INR", unit: "per person" },
    summary: "Houseboats on Dal Lake, gondola rides over Gulmarg's snowfields and pine-fringed valleys: Kashmir at its most postcard-perfect.",
    highlights: ["Overnight houseboat stay on Dal Lake", "Gulmarg Gondola ride", "Betaab Valley & Pahalgam sightseeing", "Shikara sunset ride"],
    heroImage: img("photo-1454496522488-7a8e488e8606", "Snow-capped Himalayan peaks above Kashmir"),
    gallery: [
      img("photo-1454496522488-7a8e488e8606", "Himalayan peaks, Kashmir", 1200),
      img("photo-1486870591958-9b9d0d1dda99", "Mountain valley, Kashmir", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Srinagar", description: "On arrival, transfer by shikara to your houseboat on Dal Lake — a fitted-out floating room that's one of the trip's genuine highlights, not just a novelty stop. In the evening, take a sunset shikara ride across the lake, past floating gardens and the Mughal Gardens' silhouette." },
      { day: 2, title: "Srinagar to Gulmarg", description: "Drive to Gulmarg and ride the Gondola, one of the highest cable cars in the world, up over pine forest and (season-dependent) snowfields for panoramic Himalayan views, before returning to Srinagar for the night." },
      { day: 3, title: "Srinagar to Pahalgam", description: "Drive to Pahalgam via the Awantipora temple ruins and, in season, fields of saffron in bloom near Pampore — a scenic route that breaks up the journey with genuine stops rather than just transit." },
      { day: 4, title: "Pahalgam Sightseeing", description: "Spend the day touring the valleys around Pahalgam: Betaab Valley, named after the Bollywood film shot there, the pine-forested Aru Valley, and Chandanwari, the base camp for the Amarnath Yatra." },
      { day: 5, title: "Pahalgam to Sonmarg", description: "A scenic drive along the Sindh River to Sonmarg, the \"Meadow of Gold,\" with glacier-fed streams and alpine scenery lining much of the route." },
      { day: 6, title: "Sonmarg to Srinagar", description: "Return drive to Srinagar, with the evening free to browse the local markets for pashmina shawls, papier-mâché crafts and saffron before the trip winds down." },
      { day: 7, title: "Departure", description: "Transfer to Srinagar airport for your onward journey." },
    ],
    inclusions: ["6 nights stay incl. 1 night houseboat", "Daily breakfast", "Private vehicle throughout", "Gondola tickets (Phase 1)"],
    exclusions: ["Airfare", "Lunch & dinner", "Pony/sledge charges", "Personal expenses"],
    bestSeason: "April – October",
  },
  {
    slug: "darjeeling-sikkim-tour",
    title: "Darjeeling & Sikkim Delight",
    category: "india-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Darjeeling", "Gangtok", "Pelling"],
    price: { amount: 31999, currency: "INR", unit: "per person" },
    summary: "Tea gardens at dawn, the toy train through the hills, and Kanchenjunga views from Sikkim's monasteries.",
    highlights: ["Tiger Hill sunrise over Kanchenjunga", "Darjeeling Himalayan Railway (toy train) ride", "Tea garden walk & tasting", "Rumtek Monastery visit"],
    heroImage: img("photo-1518002054494-3a6f94352e9d", "Himalayan hill town in the Darjeeling-Sikkim region"),
    gallery: [
      img("photo-1518002054494-3a6f94352e9d", "Himalayan hill town, Sikkim", 1200),
      img("photo-1486870591958-9b9d0d1dda99", "Mountain views near Darjeeling", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Bagdogra to Darjeeling", description: "Land at Bagdogra and drive up into the hills — the road climbs steadily through tea estates and pine forest before reaching Darjeeling. Spend the evening strolling Mall Road, the town's pedestrian promenade with mountain views and cafes." },
      { day: 2, title: "Tiger Hill Sunrise", description: "Set off before dawn for the Tiger Hill viewpoint to watch sunrise light up the Kanchenjunga range. Afterward, visit a working tea garden to see how Darjeeling's famous leaves are grown and processed, then take a short ride on the UNESCO-listed Darjeeling Himalayan Railway, the \"toy train.\"" },
      { day: 3, title: "Darjeeling to Pelling", description: "Drive across the border into Sikkim, through forested hills and small mountain villages, arriving in Pelling by evening with views toward the Kanchenjunga massif." },
      { day: 4, title: "Pelling Sightseeing", description: "Visit Pemayangtse Monastery, one of Sikkim's oldest Buddhist monasteries, then walk the glass Skywalk for valley views before continuing to nearby waterfalls for a relaxed afternoon in nature." },
      { day: 5, title: "Pelling to Gangtok", description: "Drive to Gangtok, Sikkim's capital, a hillside city of colorful buildings and prayer flags set against the mountains." },
      { day: 6, title: "Gangtok Sightseeing", description: "Visit Rumtek Monastery, one of the largest and most significant monasteries in Sikkim, then spend the afternoon browsing MG Marg's shops and cafes before a cable car ride over the city for panoramic views." },
      { day: 7, title: "Departure", description: "Drive back down to Bagdogra for your onward flight, with the mountains gradually giving way to the plains." },
    ],
    inclusions: ["6 nights hotel stay", "Daily breakfast", "Toy train tickets", "Private vehicle throughout"],
    exclusions: ["Airfare", "Lunch & dinner", "Sikkim inner line permit fees", "Personal expenses"],
    bestSeason: "March – May, October – December",
  },
  {
    slug: "buddhist-circuit-tour",
    title: "Buddhist Circuit Tour",
    category: "india-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Bodh Gaya", "Rajgir", "Nalanda", "Varanasi", "Sarnath"],
    price: { amount: 29999, currency: "INR", unit: "per person" },
    summary: "A pilgrimage through the Buddha's life, from enlightenment at Bodh Gaya to the first sermon at Sarnath.",
    highlights: ["Mahabodhi Temple, Bodh Gaya", "Nalanda University ruins", "Evening Ganga Aarti in Varanasi", "Sarnath deer park & stupa"],
    heroImage: img("photo-1477587458883-47145ed94245", "Ancient Indian heritage architecture on the Buddhist circuit"),
    gallery: [
      img("photo-1477587458883-47145ed94245", "Historic architecture, India", 1200),
      img("photo-1599661046289-e31897846e41", "Ancient fort architecture, India", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Bodh Gaya", description: "On arrival, visit the Mahabodhi Temple complex and the Bodhi Tree, the site where the Buddha is believed to have attained enlightenment — one of the most significant pilgrimage points in the Buddhist world, with monks and pilgrims from across Asia in quiet meditation around the grounds." },
      { day: 2, title: "Bodh Gaya to Rajgir & Nalanda", description: "Drive to Nalanda to walk through the ruins of its ancient university, once one of the world's great centers of learning, then continue to Rajgir to visit its natural hot springs, held sacred since ancient times." },
      { day: 3, title: "Rajgir to Varanasi", description: "Drive to Varanasi, one of the world's oldest continuously inhabited cities, and in the evening watch the Ganga Aarti ceremony at the ghats — a nightly ritual of fire, chanting and bells performed on the riverbank." },
      { day: 4, title: "Varanasi & Sarnath", description: "Rise early for a boat ride on the Ganges at sunrise, watching the ghats come to life with bathers and ritual, then visit Sarnath's deer park, where the Buddha delivered his first sermon after enlightenment." },
      { day: 5, title: "Varanasi Sightseeing", description: "Walk through the old city's narrow lanes to temples including Kashi Vishwanath, and browse the local markets known for silk saris and brassware." },
      { day: 6, title: "Leisure Day", description: "A free day to revisit favourite sights, take an optional day trip, or simply spend unhurried time absorbing the city before the tour concludes." },
      { day: 7, title: "Departure", description: "Transfer to Varanasi airport for your onward journey." },
    ],
    inclusions: ["6 nights hotel stay", "Daily breakfast", "Private vehicle throughout", "Sunrise boat ride in Varanasi"],
    exclusions: ["Airfare", "Lunch & dinner", "Monument entry fees", "Personal expenses"],
    bestSeason: "October – March",
  },
  {
    slug: "ayodhya-varanasi-prayagraj",
    title: "Ayodhya Varanasi Prayagraj",
    category: "spiritual-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Ayodhya", "Varanasi", "Prayagraj"],
    price: { amount: 19999, currency: "INR", unit: "per person" },
    summary:
      "Three of India's holiest cities in one trip: darshan at the Ram Janmabhoomi temple in Ayodhya, the ghats and Ganga Aarti of Varanasi, and a boat to the Triveni Sangam at Prayagraj.",
    highlights: [
      "Ram Mandir darshan, Ayodhya",
      "Evening Ganga Aarti at Dashashwamedh Ghat, Varanasi",
      "Boat ride at the Triveni Sangam, Prayagraj",
      "Hanuman Garhi and Kashi Vishwanath Temple visits",
    ],
    heroImage: img("photo-1599661046289-e31897846e41", "Sacred temple architecture on the Ayodhya-Varanasi-Prayagraj circuit"),
    gallery: [
      img("photo-1599661046289-e31897846e41", "Temple architecture, Ayodhya", 1200),
      img("photo-1477587458883-47145ed94245", "Heritage architecture, Varanasi", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Ayodhya", description: "On arrival by air or rail, transfer to your hotel, then head to the Saryu Ghat in the evening for the Saryu Aarti — a devotional fire ceremony performed on the riverbank as the town settles into night." },
      { day: 2, title: "Ayodhya Darshan", description: "Visit the Ram Mandir, Hanuman Garhi and Kanak Bhawan, three of Ayodhya's most revered temples, before driving on to Varanasi in the afternoon." },
      { day: 3, title: "Varanasi Sightseeing", description: "Visit the Kashi Vishwanath Temple and wander the old city's narrow alleys lined with shops and smaller shrines, then in the evening watch the Ganga Aarti at Dashashwamedh Ghat, one of the city's most striking rituals." },
      { day: 4, title: "Sunrise Boat Ride & Prayagraj", description: "Take an early boat ride on the Ganges as the ghats come alive at sunrise, then drive to Prayagraj, the city at the confluence of the Ganges, Yamuna and mythical Saraswati rivers." },
      { day: 5, title: "Prayagraj Darshan", description: "Take a boat out to the Triveni Sangam, the meeting point of the three rivers, then visit the Akshayavat, a sacred fig tree with deep mythological significance, and the Hanuman Mandir nearby." },
      { day: 6, title: "Departure", description: "Transfer to Prayagraj or Varanasi airport for your onward journey." },
    ],
    inclusions: ["5 nights hotel stay", "Daily breakfast", "Private vehicle throughout", "Sangam & sunrise boat rides"],
    exclusions: ["Airfare/train fare", "Lunch & dinner", "Temple donations", "Personal expenses"],
    bestSeason: "October – March",
    featured: true,
  },
  {
    slug: "sri-lanka-delight-tour",
    title: "Sri Lanka Delight Tour",
    category: "international-tours",
    duration: { nights: 6, days: 7 },
    destinations: ["Colombo", "Kandy", "Nuwara Eliya", "Bentota"],
    price: { amount: 62999, currency: "INR", unit: "per person" },
    summary: "Tea-country hills, ancient temples and a golden coastline: Sri Lanka's highlights in one easy loop.",
    highlights: ["Temple of the Tooth, Kandy", "Nuwara Eliya tea plantation tour", "Pinnawala Elephant Orphanage", "Bentota beach & river safari"],
    heroImage: img("photo-1573790387438-4da905039392", "Coastal cliffs and turquoise water, Sri Lanka"),
    gallery: [
      img("photo-1573790387438-4da905039392", "Coastal cliffs, Sri Lanka", 1200),
      img("photo-1512343879784-a960bf40e7f2", "Golden coastline, Sri Lanka", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Colombo", description: "On arrival, transfer to your hotel, then take a relaxed evening tour of Colombo, taking in colonial-era buildings, the Galle Face Green promenade and the city's lively waterfront." },
      { day: 2, title: "Colombo to Kandy", description: "Drive to Kandy, stopping en route at the Pinnawala Elephant Orphanage to see rescued elephants bathe and feed, then settle into Kandy in time for an evening traditional Kandyan cultural show of dance and drumming." },
      { day: 3, title: "Kandy Sightseeing", description: "Visit the Temple of the Sacred Tooth Relic, one of Buddhism's most venerated sites, then stroll through the Royal Botanical Gardens at Peradeniya with its avenues of towering trees and orchid house." },
      { day: 4, title: "Kandy to Nuwara Eliya", description: "Drive up into the hill country to Nuwara Eliya, touring a working tea plantation and factory along the way to see how Ceylon tea is picked, withered and rolled." },
      { day: 5, title: "Nuwara Eliya to Bentota", description: "A scenic drive down from the cool hill country to the coast at Bentota, with the landscape shifting from tea-covered slopes to palm-lined beaches." },
      { day: 6, title: "Bentota Beach Day", description: "Take a river safari along the Bentota Ganga through mangroves and lagoons, then spend the rest of the day at leisure on the beach." },
      { day: 7, title: "Departure", description: "Transfer to Bandaranaike International Airport for your onward flight." },
    ],
    inclusions: ["6 nights hotel stay", "Daily breakfast", "Private vehicle throughout", "Tea factory & cultural show tickets"],
    exclusions: ["International airfare", "Sri Lanka ETA visa", "Lunch & dinner", "Personal expenses"],
    bestSeason: "December – March",
  },
  {
    slug: "amazing-bhutan-tour",
    title: "Amazing Bhutan Tour",
    category: "international-tours",
    duration: { nights: 5, days: 6 },
    destinations: ["Paro", "Thimphu", "Punakha"],
    price: { amount: 69999, currency: "INR", unit: "per person" },
    summary: "The Tiger's Nest monastery, dzongs draped over river valleys, and the quiet calm of the last Himalayan kingdom.",
    highlights: ["Tiger's Nest (Paro Taktsang) hike", "Punakha Dzong river-valley views", "Thimphu monasteries & local markets", "Traditional Bhutanese archery demonstration"],
    heroImage: img("photo-1518002054494-3a6f94352e9d", "Traditional Himalayan village and monastery, Bhutan"),
    gallery: [
      img("photo-1518002054494-3a6f94352e9d", "Himalayan monastery village, Bhutan", 1200),
      img("photo-1486870591958-9b9d0d1dda99", "Himalayan valley, Bhutan", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Paro to Thimphu", description: "Fly into Paro on one of the world's most scenic approaches, weaving between Himalayan peaks, then drive to Thimphu, Bhutan's capital, along the Paro Chhu river valley." },
      { day: 2, title: "Thimphu Sightseeing", description: "Visit the towering Buddha Dordenma statue overlooking the valley, browse the weekend market for local produce and crafts, and stop at a few of Thimphu's monasteries and chortens." },
      { day: 3, title: "Thimphu to Punakha", description: "Drive over Dochula Pass, stopping at its 108 memorial chortens for views of the eastern Himalayas on a clear day, then continue to Punakha Dzong, a fortress-monastery set dramatically at the confluence of two rivers." },
      { day: 4, title: "Punakha to Paro", description: "Return drive to Paro, with the rest of the evening free to relax after a full few days of touring." },
      { day: 5, title: "Tiger's Nest Hike", description: "Take the half-day hike up to Paro Taktsang, the famous \"Tiger's Nest\" monastery clinging to a cliff face 900 metres above the valley floor — Bhutan's most iconic sight and well worth the climb." },
      { day: 6, title: "Departure", description: "Transfer to Paro airport for your onward flight." },
    ],
    inclusions: ["5 nights hotel stay", "All meals (as per Bhutan tourism norms)", "Private vehicle & licensed guide", "Sustainable Development Fee"],
    exclusions: ["International airfare", "Bhutan visa processing", "Personal expenses", "Tips"],
    bestSeason: "March – May, September – November",
  },
];

const allPackages: TourPackage[] = [
  ...coreTourPackages,
  ...goldenTrianglePackages,
  ...rajasthanPackages,
  ...charDhamPackages,
  ...doDhamPackages,
  ...ayodhyaRamayanaPackages,
  ...kashmirPackages,
  ...sikkimPackages,
  ...goaPackages,
  ...keralaPackages,
  ...tamilNaduPackages,
  ...jyotirlingaPackages,
  ...lehLadakhPackages,
  ...buddhistCircuitPackages,
  ...himachalPackages,
  ...nepalPackages,
  ...uttarakhandPackages,
  ...yogaPackages,
  ...andamanLakshadweepPackages,
];

// Every package's hero and gallery come from the verified place photo library.
export const tourPackages: TourPackage[] = withVerifiedImages(allPackages, (slug) => getThemeForSlug(slug)?.path);

export function getPackageBySlug(slug: string) {
  return tourPackages.find((p) => p.slug === slug);
}

export function getPackagesByCategory(category?: string) {
  if (!category) return tourPackages;
  return tourPackages.filter((p) => p.category === category);
}

export function getFeaturedPackages() {
  return tourPackages.filter((p) => p.featured);
}

export function getRelatedPackages(pkg: TourPackage, limit = 3) {
  const pool = tourPackages.filter((p) => p.slug !== pkg.slug);
  const theme = getThemeForSlug(pkg.slug);

  if (theme) {
    const sameTheme = pool.filter((p) => theme.slugs.includes(p.slug));
    if (sameTheme.length >= limit) return sameTheme.slice(0, limit);
    const sameCategory = pool.filter(
      (p) => p.category === pkg.category && !theme.slugs.includes(p.slug)
    );
    return [...sameTheme, ...sameCategory].slice(0, limit);
  }

  return pool.filter((p) => p.category === pkg.category).slice(0, limit);
}
