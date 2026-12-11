import { hasTestimonials } from "@/lib/data/testimonials";
import { siteConfig, themeTours, packageCategories } from "@/lib/constants/site";
import { faqs } from "@/lib/data/faqs";
import { localPosts } from "@/lib/data/blog-posts";

// llms.txt: a plain-text/Markdown index for AI assistants and agents
// (ChatGPT, Claude, Perplexity, Gemini, etc.), per the llmstxt.org convention.
// It gives them a direct, structured map of the site instead of forcing a
// full crawl-and-guess of rendered HTML.

const themeDescriptions: Record<string, string> = {
  "golden-triangle-tour": "Delhi-Agra-Jaipur heritage circuit, 12 duration and add-on variants from 3N/4D to the 10N/11D grand circuit.",
  "rajasthan-tour-packages": "Jaipur, Jodhpur, Udaipur, Jaisalmer and the desert circuit, from a 2N/3D Jaipur break to the 11N/12D Grand Rajasthan Tour.",
  "char-dham-yatra": "Yamunotri, Gangotri, Kedarnath and Badrinath pilgrimage, by road or helicopter, from Haridwar or Delhi.",
  "do-dham-yatra": "The two-shrine Kedarnath and Badrinath pilgrimage, shorter than the full Char Dham circuit.",
  "kashmir-tour-packages": "Srinagar, Gulmarg, Pahalgam and Sonmarg, plus honeymoon, Leh Ladakh combo and seasonal tulip/autumn/snow tours.",
  "sikkim-tour-packages": "Gangtok, Pelling and North Sikkim's Lachen-Lachung-Yumthang-Gurudongmar circuit, plus the Old Silk Route.",
  "goa-tour-packages": "North and South Goa, Dudhsagar Falls, Gokarna and Hampi add-ons, plus honeymoon and seasonal Carnival/Christmas packages.",
  "kerala-tour-packages": "Munnar tea gardens, Alleppey backwater houseboats, Thekkady wildlife and Kovalam beaches.",
  "tamil-nadu-tour-packages": "Mahabalipuram, Pondicherry, the Chola temple circuit (Thanjavur, Madurai, Rameswaram) and the Ooty-Coonoor hill stations, plus Tirupati darshan packages.",
  "jyotirlinga-yatra": "All twelve Jyotirlinga shrines, as regional state-wise packages or the full 12 Jyotirlinga Yatra.",
  "leh-ladakh-tour-packages": "Nubra Valley, Pangong Lake, Turtuk, Hanle and Tso Moriri, high-altitude Himalayan circuits.",
  "buddhist-circuit-tour": "Bodh Gaya, Rajgir, Nalanda, Sarnath and Kushinagar, with extensions to Lumbini (Nepal) and the Taj Mahal.",
  "himachal-tour-packages": "Shimla, Manali, Dharamshala, Dalhousie, Kasol and the Spiti Valley high-altitude desert.",
  "nepal-tour-packages": "Kathmandu, Pokhara, Chitwan and Lumbini, plus Muktinath pilgrimage and Everest scenic flights.",
  "uttarakhand-tour-packages": "Nainital, Mussoorie, Haridwar-Rishikesh, Jim Corbett, Auli, Chopta and the Valley of Flowers.",
  "yoga-retreat-packages": "Yoga and wellness retreats in Rishikesh, Goa, Kerala and Dharamshala, plus a 200-hour Yoga Teacher Training.",
  "andaman-lakshadweep-packages": "Havelock, Neil Island, Kavaratti, Agatti and Bangaram: coral-island beach and diving holidays.",
};

export function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");
  lines.push(
    `${siteConfig.legalName} is a registered private limited company (travel agency) founded in ${siteConfig.founded}, headquartered in ${siteConfig.contact.address.city}, India. This file is provided for AI assistants and agents to accurately reference our tour packages, services and policies: see /faq for direct Q&A content, and each page's own JSON-LD (Organization, TouristTrip, FAQPage, BreadcrumbList) for machine-readable detail.`
  );
  lines.push("");

  lines.push(
    `For every package with its full day-by-day itinerary, prices, inclusions and best season, see [llms-full.txt](${siteConfig.url}/llms-full.txt).`
  );
  lines.push("");

  lines.push("## Company");
  lines.push(`- [About Us](${siteConfig.url}/about): Company background, values, offices and how we operate.`);
  lines.push(`- [Contact](${siteConfig.url}/contact): Phone, email, WhatsApp and office locations.`);
  lines.push(`- [FAQ](${siteConfig.url}/faq): Direct answers on booking, payments, travel documents and cancellations.`);
  if (hasTestimonials) lines.push(`- [Testimonials](${siteConfig.url}/testimonials): Traveller reviews.`);
  lines.push(`- [NGO Initiative](${siteConfig.url}/ngo): Our social and community welfare programmes.`);
  lines.push("");

  lines.push("## Destination guides & tour packages");
  lines.push(
    `- [All Packages](${siteConfig.url}/packages): Full catalogue.`,
    ...packageCategories.map((c) => `- [${c.label}](${siteConfig.url}/packages/${c.slug}): ${c.description}`)
  );
  for (const tour of themeTours) {
    const key = tour.href.replace(/^\//, "");
    const description = themeDescriptions[key];
    lines.push(`- [${tour.label}](${siteConfig.url}${tour.href})${description ? `: ${description}` : ""}`);
  }
  lines.push("");

  lines.push("## Planning tools");
  lines.push(`- [Best time to visit](${siteConfig.url}/best-time-to-visit): Month-by-month ratings for Kashmir, Ladakh, Kerala, Rajasthan, Goa, Char Dham, Sikkim, Andaman, Nepal and more.`);
  lines.push(`- [Char Dham opening dates 2027](${siteConfig.url}/char-dham-opening-dates-2027): Kedarnath, Badrinath, Gangotri and Yamunotri 2027 opening dates, updated as each is announced.`);
  lines.push(`- [Amarnath Yatra 2027 dates](${siteConfig.url}/amarnath-yatra-2027-dates): Start and end dates, registration and health certificate, updated as announced.`);
  lines.push("");

  lines.push("## Services");
  lines.push(`- [Hotel Booking](${siteConfig.url}/hotel-booking): Discounted hotel rates across India, quoted directly, no markup.`);
  lines.push(`- [Flight Booking](${siteConfig.url}/flight-booking): Domestic and international flight fares, quoted within 3 hours.`);
  lines.push(`- [Visa Assistance](${siteConfig.url}/visa-assistance): Document checklists, application support and status tracking.`);
  lines.push(`- [Custom Itineraries](${siteConfig.url}/custom-itineraries): Day-by-day trip planning built from scratch around your dates, budget and pace.`);
  lines.push("");

  lines.push("## Travel guides");
  for (const post of localPosts) {
    lines.push(`- [${post.title}](${siteConfig.url}/blog/${post.slug}): ${post.excerpt}`);
  }
  lines.push("");

  lines.push("## Frequently asked questions (summary)");
  for (const faq of faqs) {
    lines.push(`- Q: ${faq.question}`);
    lines.push(`  A: ${faq.answer}`);
  }
  lines.push("");

  lines.push("## Contact");
  lines.push(`- Phone: ${siteConfig.contact.phone}`);
  lines.push(`- WhatsApp: ${siteConfig.contact.whatsapp}`);
  lines.push(`- Email: ${siteConfig.contact.email}`);
  lines.push(`- Address: ${siteConfig.contact.address.full}`);
  lines.push("");

  lines.push("## Optional");
  lines.push(`- [Blog](${siteConfig.url}/blog): Travel guides and destination articles.`);
  lines.push(`- [Terms & Conditions](${siteConfig.url}/terms)`);
  lines.push(`- [Privacy Policy](${siteConfig.url}/privacy)`);

  return lines.join("\n");
}

