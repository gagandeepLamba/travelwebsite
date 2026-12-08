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
      "India's most iconic circuit — Delhi's monuments, the Taj Mahal at sunrise, and Jaipur's pink-hued forts and palaces.",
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
      { day: 1, title: "Arrive Delhi", description: "Airport pickup, evening at leisure, welcome briefing with your travel expert." },
      { day: 2, title: "Delhi Sightseeing", description: "Humayun's Tomb, India Gate, Qutub Minar and a stroll through Old Delhi's spice lanes." },
      { day: 3, title: "Delhi to Agra", description: "Drive to Agra on the Yamuna Expressway (about 3.5 hours), check in, and visit Agra Fort in the late afternoon, when the red sandstone glows and you get your first view of the Taj across the river." },
      { day: 4, title: "Taj Mahal Sunrise & Jaipur", description: "Sunrise at the Taj Mahal, then a scenic drive to Jaipur via Fatehpur Sikri." },
      { day: 5, title: "Jaipur Sightseeing", description: "Amber Fort, City Palace, Hawa Mahal and the local bazaars." },
      { day: 6, title: "Departure", description: "Transfer to Jaipur/Delhi airport for onward journey." },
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
      "Yamunotri, Gangotri, Kedarnath and Badrinath in twelve days from Haridwar — the full Garhwal circuit by road, with the Kedarnath trek or helicopter arranged and drivers who know these mountain roads.",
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
      { day: 1, title: "Arrive Haridwar/Dehradun", description: "Pickup and transfer to hotel, briefing for the yatra ahead." },
      { day: 2, title: "Drive to Barkot", description: "Drive up from Haridwar into the Yamuna valley to Barkot, the base for Yamunotri. It's a long day on hill roads, so evening is for an early dinner and rest." },
      { day: 3, title: "Yamunotri Darshan", description: "Trek to Yamunotri temple and back, drive to Uttarkashi." },
      { day: 4, title: "Gangotri Darshan", description: "Drive through the Harsil valley's apple orchards to Gangotri, the source shrine of the Ganga, for darshan, and return to Uttarkashi by evening." },
      { day: 5, title: "Drive to Guptkashi", description: "A full day on the road from Uttarkashi to Guptkashi, the base for Kedarnath. We confirm the trek plan or helicopter slot with you tonight." },
      { day: 6, title: "Kedarnath Trek/Darshan", description: "Trek or helicopter to Kedarnath, darshan and overnight." },
      { day: 7, title: "Return to Guptkashi", description: "Trek or fly back down from Kedarnath and drive to Guptkashi. Most people sleep well tonight." },
      { day: 8, title: "Drive to Badrinath", description: "Drive to Badrinath via Joshimath, the winter seat of Lord Badrinath, and settle in for the evening aarti." },
      { day: 9, title: "Badrinath Darshan", description: "A dip in the Tapt Kund hot spring and darshan at Badrinath temple, then Mana, the last Indian village before the Tibet border." },
      { day: 10, title: "Drive to Rudraprayag", description: "Begin the drive back down the Alaknanda valley to Rudraprayag, where it meets the Mandakini." },
      { day: 11, title: "Drive to Haridwar/Rishikesh", description: "The last stretch down to the plains, in time for the evening Ganga Aarti at Har Ki Pauri — a fitting end to the yatra." },
      { day: 12, title: "Departure", description: "Check out after breakfast. Transfer to Dehradun's Jolly Grant airport or Haridwar station for your journey home." },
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
      "Forts, palaces, desert dunes and lakeside romance — the definitive grand tour of Rajasthan's royal heritage.",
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
      { day: 1, title: "Arrive Jaipur", description: "Welcome and check-in, evening at Chokhi Dhani cultural village." },
      { day: 2, title: "Jaipur Sightseeing", description: "Amber Fort early, before the heat and the queues, then the City Palace and Jantar Mantar's giant astronomical instruments. Evening free for Johari Bazaar." },
      { day: 3, title: "Jaipur to Jodhpur", description: "Drive west via Ajmer, stopping at Pushkar for its lake, ghats and one of India's few Brahma temples, and reach Jodhpur by evening." },
      { day: 4, title: "Jodhpur Sightseeing", description: "Mehrangarh Fort, Jaswant Thada, blue city walk." },
      { day: 5, title: "Jodhpur to Jaisalmer", description: "Drive into the Thar to Jaisalmer, about five hours, with the landscape turning to scrub and sand as you go." },
      { day: 6, title: "Jaisalmer Fort & Desert Camp", description: "Fort and haveli visits, sunset camel safari, overnight desert camp." },
      { day: 7, title: "Jaisalmer to Udaipur", description: "A long day's drive from the desert to the Aravalli hills and Udaipur. We break it up with a stop at the Ranakpur Jain temple if time allows." },
      { day: 8, title: "Udaipur Sightseeing", description: "City Palace, boat ride on Lake Pichola, Saheliyon Ki Bari." },
      { day: 9, title: "Leisure Day, Udaipur", description: "Free day for shopping or an optional Kumbhalgarh Fort excursion." },
      { day: 10, title: "Departure", description: "Transfer to Udaipur airport for onward journey." },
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
      "Misty tea gardens, houseboat cruises and swaying palms — God's Own Country at its most relaxing.",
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
      { day: 1, title: "Arrive Kochi", description: "Fort Kochi heritage walk, evening Kathakali show." },
      { day: 2, title: "Kochi to Munnar", description: "Drive up from the coast into the Western Ghats, past cardamom and pepper plantations and the Cheeyappara waterfalls, to Munnar's tea country." },
      { day: 3, title: "Munnar Sightseeing", description: "Tea Museum, Eravikulam National Park, viewpoints." },
      { day: 4, title: "Munnar to Alleppey", description: "Drive down to Alleppey and board your private kettuvallam houseboat for a night on the backwaters, with a Kerala lunch and dinner cooked on board." },
      { day: 5, title: "Houseboat Cruise", description: "Cruise the backwaters, disembark and transfer to Kumarakom." },
      { day: 6, title: "Kumarakom Leisure", description: "Optional Ayurvedic massage, village cycling tour." },
      { day: 7, title: "Departure", description: "Check out after breakfast and transfer to Kochi airport for your flight home." },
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
    summary: "Sun, sand and Portuguese heritage — a laid-back coastal break for beach lovers and nightlife alike.",
    highlights: ["Beach-facing resort stay", "Old Goa churches heritage tour", "Sunset cruise on the Mandovi", "Free day for water sports"],
    heroImage: img("photo-1512343879784-a960bf40e7f2", "Palm-fringed beach in Goa"),
    gallery: [
      img("photo-1512343879784-a960bf40e7f2", "Goa beach at sunset", 1200),
      img("photo-1548574505-5e239809ee19", "Coastal shoreline, Goa", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Goa", description: "Land in Goa and check in at your beach resort. The rest of the day is for the beach — sunset is the Goan welcome." },
      { day: 2, title: "North Goa Tour", description: "Fort Aguada, Baga & Calangute beaches, flea market (seasonal)." },
      { day: 3, title: "South Goa & Old Goa", description: "Basilica of Bom Jesus, Se Cathedral, quieter southern beaches." },
      { day: 4, title: "Leisure / Sunset Cruise", description: "Free day, optional evening cruise on the Mandovi River." },
      { day: 5, title: "Departure", description: "Check out after breakfast and transfer to Dabolim or Mopa airport." },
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
    highlights: ["Khardung La — one of the world's highest motorable passes", "Overnight camp by Pangong Lake", "Nubra Valley double-hump camel ride", "Monastery visits at Thiksey & Hemis"],
    heroImage: img("photo-1626621341517-bbf3d9990a23", "Mountain lake and peaks in Ladakh"),
    gallery: [
      img("photo-1626621341517-bbf3d9990a23", "Ladakh valley landscape", 1200),
      img("photo-1454496522488-7a8e488e8606", "High-altitude Himalayan range", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Leh", description: "Acclimatisation day, gentle local market walk." },
      { day: 2, title: "Leh Local Sightseeing", description: "An easy day for acclimatising: Shanti Stupa, Leh Palace and a slow walk through the old town's markets. Don't rush this day — the passes ahead are above 5,000 m." },
      { day: 3, title: "Leh to Nubra Valley", description: "Cross Khardung La, camel ride at Hunder dunes." },
      { day: 4, title: "Nubra to Pangong Lake", description: "Drive from Nubra to Pangong Lake along the Shyok river, with a permit we arrange, and spend the night in a lakeside camp. It gets very cold after dark, even in summer." },
      { day: 5, title: "Pangong to Leh", description: "Drive back to Leh over Chang La, one of the highest passes on the route, with the evening free in town." },
      { day: 6, title: "Monastery Circuit", description: "Thiksey monastery for morning prayers, Hemis — the largest in Ladakh — and Shey Palace on the way back." },
      { day: 7, title: "Leisure Day", description: "Optional Magnetic Hill & Sangam point excursion." },
      { day: 8, title: "Departure", description: "Check out and transfer to Leh airport. Flights leave early in the day to avoid afternoon winds." },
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
    summary: "India's most legendary luxury train — royal cabins, onboard fine dining and a week of Rajasthan's grandest sights.",
    highlights: ["Ex-maharaja saloon-inspired cabins", "Onboard restaurant & lounge bar", "Spa car with Ayurvedic treatments", "All sightseeing across 6 destinations"],
    heroImage: img("photo-1599661046289-e31897846e41", "Amber Fort — the royal Rajasthan heritage behind the Palace on Wheels"),
    gallery: [
      img("photo-1599661046289-e31897846e41", "Amber Fort, Rajasthan", 1200),
      img("photo-1564507592333-c60657eea523", "The Taj Mahal, one of the journey's stops", 1200),
      img("photo-1477587458883-47145ed94245", "Rajasthan palace en route", 1200),
    ],
    itinerary: [
      { day: 1, title: "Board in Delhi", description: "Board the train in Delhi in the evening, with a traditional welcome on the platform and dinner in the restaurant car as you pull out." },
      { day: 2, title: "Jaipur", description: "Amber Fort in the morning, the City Palace after, and an hour in the old city's bazaars before you re-board." },
      { day: 3, title: "Jaisalmer", description: "Jaisalmer Fort, still lived in, and the carved Patwon ki Haveli, with dinner back on board." },
      { day: 4, title: "Jodhpur", description: "Mehrangarh Fort — one of the best museums in India — and a walk down through the blue lanes of the old city." },
      { day: 5, title: "Udaipur", description: "Udaipur's City Palace and a boat on Lake Pichola past the Lake Palace." },
      { day: 6, title: "Bharatpur", description: "A morning by cycle-rickshaw through Keoladeo National Park, a UNESCO bird sanctuary that fills with migratory birds in winter." },
      { day: 7, title: "Agra", description: "The Taj Mahal in the late-afternoon light, then Agra Fort before the farewell dinner on board." },
      { day: 8, title: "Return to Delhi", description: "Arrive back in Delhi in the morning and disembark after breakfast." },
    ],
    inclusions: ["7 nights onboard luxury cabin", "All meals onboard", "All sightseeing & entry fees", "Onboard spa access"],
    exclusions: ["Airfare to/from Delhi", "Alcoholic beverages", "Travel insurance", "Personal expenses"],
    bestSeason: "September – April",
    featured: true,
  },
  {
    slug: "yoga-teacher-training-rishikesh",
    title: "Yoga Teacher Training — Rishikesh",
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
      { day: 1, title: "Arrival & Orientation", description: "Welcome, ashram check-in, orientation session." },
      { day: 2, title: "Foundations", description: "The daily rhythm begins: early pranayama, two asana sessions and your first lectures on yoga philosophy and anatomy." },
      { day: 3, title: "Daily Practice Begins", description: "Structured daily schedule: pranayama, asana, anatomy, meditation." },
      { day: 7, title: "Midpoint Excursion", description: "A break from the mat: a morning walk to a forest waterfall above Rishikesh and the afternoon off." },
      { day: 10, title: "Teaching Practicum", description: "You start teaching short segments to your batch, with feedback from a senior teacher after each one." },
      { day: 14, title: "Certification", description: "Final assessment and Yoga Alliance certification ceremony." },
      { day: 15, title: "Departure", description: "Check out after breakfast. Transfer to Dehradun's Jolly Grant airport or Haridwar station." },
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
      { day: 1, title: "Arrive Kochi to Munnar", description: "Scenic drive, romantic room décor on arrival." },
      { day: 2, title: "Munnar Sightseeing", description: "Tea gardens, viewpoints, couple photoshoot spots." },
      { day: 3, title: "Munnar to Thekkady", description: "Spice plantation walk, optional Periyar boat ride." },
      { day: 4, title: "Thekkady to Alleppey", description: "Drive down to Alleppey and board your private kettuvallam houseboat for a night on the backwaters, with a Kerala lunch and dinner cooked on board." },
      { day: 5, title: "Houseboat Cruise", description: "Candlelight dinner onboard as you cruise the backwaters." },
      { day: 6, title: "Departure", description: "Check out after breakfast and transfer to Kochi airport for your flight home." },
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
      { day: 1, title: "Arrive Dubai", description: "We meet you at the airport and take you to your hotel. Evening free to settle in." },
      { day: 2, title: "Dubai City Tour", description: "Up the Burj Khalifa to the 124th-floor deck, the Dubai Mall and its fountain show, and an evening on Jumeirah Beach." },
      { day: 3, title: "Desert Safari", description: "Dune bashing, camel ride, BBQ dinner with live entertainment." },
      { day: 4, title: "Abu Dhabi Day Trip", description: "Sheikh Zayed Mosque, Louvre Abu Dhabi (optional), corniche drive." },
      { day: 5, title: "Marina Cruise & Shopping", description: "Dhow cruise dinner, free time at Dubai Marina/Souks." },
      { day: 6, title: "Departure", description: "Check out and transfer to Dubai International Airport." },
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
      { day: 1, title: "Arrive Bangkok", description: "We meet you at the airport. In the evening, dinner on a cruise down the Chao Phraya river past the lit-up temples." },
      { day: 2, title: "Bangkok City Tour", description: "The Grand Palace and the Emerald Buddha, a ferry across to Wat Arun, and a street-food walk through the markets." },
      { day: 3, title: "Bangkok to Pattaya", description: "Drive to Pattaya, about two hours, and see the Alcazar cabaret show in the evening." },
      { day: 4, title: "Coral Island", description: "A speedboat to Coral Island (Koh Larn) for a day of beaches, snorkelling and watersports." },
      { day: 5, title: "Pattaya to Phuket", description: "Fly to Phuket, check in, and spend the rest of the day on the beach." },
      { day: 6, title: "Phi Phi Islands", description: "A full day by speedboat around the Phi Phi islands — Maya Bay, snorkelling stops and lunch on the islands." },
      { day: 7, title: "Departure", description: "Check out and transfer to Phuket airport." },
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
      { day: 1, title: "Arrive Singapore", description: "We meet you at Changi and take you to your hotel. Evening by the river at Clarke Quay." },
      { day: 2, title: "Sentosa Island", description: "A full day at Universal Studios on Sentosa Island." },
      { day: 3, title: "City & Gardens", description: "City tour, Gardens by the Bay light show in the evening." },
      { day: 4, title: "Night Safari", description: "Free morning, evening Night Safari experience." },
      { day: 5, title: "Departure", description: "Check out and transfer to Changi Airport." },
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
      { day: 1, title: "Arrive Mauritius", description: "Airport pickup, romantic room décor on arrival." },
      { day: 2, title: "Port Louis City Tour", description: "Central Market, waterfront, local sightseeing." },
      { day: 3, title: "Catamaran Cruise", description: "Full-day catamaran cruise with lunch and snorkelling." },
      { day: 4, title: "Chamarel & Black River", description: "Seven Coloured Earths, waterfalls and gorge viewpoints." },
      { day: 5, title: "Leisure & Spa", description: "A free beach day, with a couple's spa session booked for the afternoon." },
      { day: 6, title: "Departure", description: "Check out and transfer to Mauritius's SSR International Airport." },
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
    summary: "Twin Towers skylines, cool highland casinos and island beaches — Malaysia's best in one easy loop.",
    highlights: ["Petronas Towers 86th-floor observation deck", "Genting Highlands cable car & theme park", "Langkawi Sky Bridge", "Island-hopping boat tour"],
    heroImage: img("photo-1596422846543-75c6fc197f07", "Petronas Towers, Kuala Lumpur"),
    gallery: [
      img("photo-1596422846543-75c6fc197f07", "Kuala Lumpur skyline", 1200),
      img("photo-1548574505-5e239809ee19", "Langkawi coastline, Malaysia", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Kuala Lumpur", description: "We meet you at the airport. Evening in Bukit Bintang for shopping and the Jalan Alor food street." },
      { day: 2, title: "KL City Tour", description: "The Petronas Towers skybridge, KLCC Park, and the 272 steps up to the Batu Caves temple." },
      { day: 3, title: "Genting Highlands", description: "The Awana Skyway cable car up to Genting Highlands for the theme park and the cool air." },
      { day: 4, title: "Fly to Langkawi", description: "Fly to Langkawi, check in, and spend the evening on the beach." },
      { day: 5, title: "Langkawi Island Tour", description: "The cable car up to the Langkawi Sky Bridge, then an island-hopping boat trip with eagle-feeding." },
      { day: 6, title: "Departure", description: "Check out and transfer to Langkawi airport for your flight home via Kuala Lumpur." },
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
    summary: "Houseboats on Dal Lake, gondola rides over Gulmarg's snowfields and pine-fringed valleys — Kashmir at its most postcard-perfect.",
    highlights: ["Overnight houseboat stay on Dal Lake", "Gulmarg Gondola ride", "Betaab Valley & Pahalgam sightseeing", "Shikara sunset ride"],
    heroImage: img("photo-1454496522488-7a8e488e8606", "Snow-capped Himalayan peaks above Kashmir"),
    gallery: [
      img("photo-1454496522488-7a8e488e8606", "Himalayan peaks, Kashmir", 1200),
      img("photo-1486870591958-9b9d0d1dda99", "Mountain valley, Kashmir", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Srinagar", description: "Check into your houseboat, evening Shikara ride on Dal Lake." },
      { day: 2, title: "Srinagar to Gulmarg", description: "Gondola ride for panoramic Himalayan views, return to Srinagar." },
      { day: 3, title: "Srinagar to Pahalgam", description: "Drive via Awantipora ruins and saffron fields." },
      { day: 4, title: "Pahalgam Sightseeing", description: "Betaab and Aru valleys and the snow bridges at Chandanwari, by local Pahalgam taxi (outside cars aren't allowed in)." },
      { day: 5, title: "Pahalgam to Sonmarg", description: "Drive along the Sindh river to Sonmarg, and walk or ride a pony up to the Thajiwas glacier." },
      { day: 6, title: "Sonmarg to Srinagar", description: "Drive back to Srinagar, with the evening free for the old city's markets — papier-mâché, walnut-wood carving and saffron." },
      { day: 7, title: "Departure", description: "Check out and transfer to Srinagar airport. Security checks here are thorough, so we leave plenty of time." },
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
      { day: 1, title: "Arrive Bagdogra to Darjeeling", description: "Scenic drive up into the hills, evening at Mall Road." },
      { day: 2, title: "Tiger Hill Sunrise", description: "Early sunrise viewpoint, then tea garden visit and toy train ride." },
      { day: 3, title: "Darjeeling to Pelling", description: "Drive from Darjeeling into West Sikkim through forest and cardamom fields to Pelling." },
      { day: 4, title: "Pelling Sightseeing", description: "Pemayangtse Monastery, Skywalk and waterfalls." },
      { day: 5, title: "Pelling to Gangtok", description: "Drive from Pelling to Gangtok, Sikkim's capital, with the evening on MG Marg." },
      { day: 6, title: "Gangtok Sightseeing", description: "Rumtek monastery, the Gangtok ropeway for a view over the city, and the Namgyal Institute of Tibetology." },
      { day: 7, title: "Departure", description: "Check out and drive down to Bagdogra airport, about four hours." },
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
    summary: "A pilgrimage through the Buddha's life — from enlightenment at Bodh Gaya to the first sermon at Sarnath.",
    highlights: ["Mahabodhi Temple, Bodh Gaya", "Nalanda University ruins", "Evening Ganga Aarti in Varanasi", "Sarnath deer park & stupa"],
    heroImage: img("photo-1477587458883-47145ed94245", "Ancient Indian heritage architecture on the Buddhist circuit"),
    gallery: [
      img("photo-1477587458883-47145ed94245", "Historic architecture, India", 1200),
      img("photo-1599661046289-e31897846e41", "Ancient fort architecture, India", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Bodh Gaya", description: "Arrive at Gaya and transfer to Bodh Gaya. In the evening, the Mahabodhi temple and the Bodhi tree, where the Buddha attained enlightenment." },
      { day: 2, title: "Bodh Gaya to Rajgir & Nalanda", description: "Drive to Rajgir for Vulture's Peak, where the Buddha preached, and on to the ruins of Nalanda, the ancient university." },
      { day: 3, title: "Rajgir to Varanasi", description: "A long drive to Varanasi, arriving in time for the evening Ganga Aarti at Dashashwamedh Ghat." },
      { day: 4, title: "Varanasi & Sarnath", description: "Sunrise boat ride on the Ganges, Sarnath deer park." },
      { day: 5, title: "Varanasi Sightseeing", description: "A walk through Varanasi's old lanes — Kashi Vishwanath, the silk weavers and a lassi stop." },
      { day: 6, title: "Leisure Day", description: "A free day. Ramnagar Fort across the river is a good half-day, or simply sit on the ghats and watch the city go by." },
      { day: 7, title: "Departure", description: "Check out and transfer to Varanasi airport." },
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
      "Three of India's holiest cities in one trip — darshan at the Ram Janmabhoomi temple in Ayodhya, the ghats and Ganga Aarti of Varanasi, and a boat to the Triveni Sangam at Prayagraj.",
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
      { day: 1, title: "Arrive Ayodhya", description: "We meet you at Ayodhya airport or station. In the evening, the aarti on the Saryu at Ram ki Paidi." },
      { day: 2, title: "Ayodhya Darshan", description: "Ram Mandir, Hanuman Garhi and Kanak Bhawan, drive to Varanasi." },
      { day: 3, title: "Varanasi Sightseeing", description: "Kashi Vishwanath Temple, old city alleys, evening Ganga Aarti at Dashashwamedh Ghat." },
      { day: 4, title: "Sunrise Boat Ride & Prayagraj", description: "Sunrise boat ride on the Ganges, drive to Prayagraj." },
      { day: 5, title: "Prayagraj Darshan", description: "Triveni Sangam boat ride, Akshayavat and Hanuman Mandir." },
      { day: 6, title: "Departure", description: "Check out and transfer to Prayagraj or Varanasi airport." },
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
    summary: "Tea-country hills, ancient temples and a golden coastline — Sri Lanka's highlights in one easy loop.",
    highlights: ["Temple of the Tooth, Kandy", "Nuwara Eliya tea plantation tour", "Pinnawala Elephant Orphanage", "Bentota beach & river safari"],
    heroImage: img("photo-1573790387438-4da905039392", "Coastal cliffs and turquoise water, Sri Lanka"),
    gallery: [
      img("photo-1573790387438-4da905039392", "Coastal cliffs, Sri Lanka", 1200),
      img("photo-1512343879784-a960bf40e7f2", "Golden coastline, Sri Lanka", 1200),
    ],
    itinerary: [
      { day: 1, title: "Arrive Colombo", description: "We meet you at Colombo airport. Evening drive along Galle Face Green and through the old Fort district." },
      { day: 2, title: "Colombo to Kandy", description: "Pinnawala Elephant Orphanage en route, evening cultural show." },
      { day: 3, title: "Kandy Sightseeing", description: "The Temple of the Tooth Relic and the Royal Botanical Gardens at Peradeniya." },
      { day: 4, title: "Kandy to Nuwara Eliya", description: "Drive up into hill country to Nuwara Eliya, stopping at a tea estate to see how Ceylon tea is picked and processed." },
      { day: 5, title: "Nuwara Eliya to Bentota", description: "Drive down from the hills to Bentota on the southwest coast." },
      { day: 6, title: "Bentota Beach Day", description: "A boat safari on the Madu Ganga's mangroves in the morning, and the beach after." },
      { day: 7, title: "Departure", description: "Transfer to Bandaranaike International Airport." },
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
      { day: 1, title: "Arrive Paro to Thimphu", description: "Fly into Paro — one of the world's most dramatic landings — and drive to Thimphu, about an hour." },
      { day: 2, title: "Thimphu Sightseeing", description: "Buddha Dordenma, weekend market, local monasteries." },
      { day: 3, title: "Thimphu to Punakha", description: "Over Dochula pass and its 108 chortens to Punakha Dzong, where two rivers meet." },
      { day: 4, title: "Punakha to Paro", description: "Drive back to Leh over Chang La, one of the highest passes on the route, with the evening free in town." },
      { day: 5, title: "Tiger's Nest Hike", description: "The hike up to Paro Taktsang, the Tiger's Nest monastery on a cliff 900 m above the valley — about five hours return." },
      { day: 6, title: "Departure", description: "Check out and transfer to Paro airport." },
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
