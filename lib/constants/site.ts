// Resolves, in order: an explicit NEXT_PUBLIC_SITE_URL override, Vercel's stable
// production domain, the current Vercel deployment URL (previews), then a
// hardcoded fallback for local dev / other hosts.
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "https://www.planourtravel.com";
}

export const siteConfig = {
  name: "Plan Our Travel India",
  shortName: "Plan Our Travel",
  legalName: "Plan Our Travel India Pvt. Ltd.",
  tagline: "India tours, pilgrimages & retreats, planned from Delhi",
  description:
    "Plan Our Travel India is a Delhi travel company that plans India tours, Char Dham and other pilgrimages, yoga retreats in Rishikesh and trips abroad, with a real planner on the phone from your first enquiry to the drive home.",
  url: resolveSiteUrl(),
  keywords: [
    "India tour packages",
    "international tour packages",
    "yoga retreat India",
    "luxury train India",
    "Golden Triangle tour",
    "Kerala backwaters package",
    "Rajasthan tour package",
    "honeymoon packages India",
    "custom travel itinerary India",
    "travel agency Delhi",
  ],
  founded: 2012,
  philosophy: "You just think, and we will make it happen for you.",
  contact: {
    phone: "+91-8920239200",
    phoneHref: "tel:+918920239200",
    mobile: "+91-7015213971",
    mobileHref: "tel:+917015213971",
    landline: "011-40199447",
    landlineHref: "tel:+911140199447",
    whatsapp: "+91-7840040998",
    whatsappNumber: "917840040998",
    email: "info@planourtravel.com",
    address: {
      line1: "Basement, NIL 4B, Malviya Nagar",
      city: "New Delhi",
      state: "Delhi",
      postalCode: "110017",
      country: "India",
      full: "Basement, NIL 4B, Malviya Nagar, New Delhi 110017, India",
    },
    branchAddress:
      "Near Ram Sharan Mandir, 1 Raghunath Puri Colony, Tejli Road, Jagadhri, Yamuna Nagar, Haryana 135001, India",
  },
  departments: [
    { label: "Inbound tours", phone: "+91-8920239200", email: "vikas@planourtravel.com" },
    { label: "Domestic tours", phone: "011-40199447", email: "rajesh@planourtravel.com" },
    { label: "Hotel bookings", phone: "011-40199447", email: "info@planourtravel.com" },
  ],
  associateOffices: [
    "Rishikesh",
    "Bikaner",
    "Varanasi",
    "Agra",
    "Khajuraho",
    "Ahmedabad",
    "Aurangabad",
    "Shimla",
    "Kolkata",
    "Gujarat",
  ],
  internationalOffices: ["Kathmandu, Nepal", "St. Petersburg, Russia", "Dubai, UAE", "Paris, France"],
  hours: "Mon – Sat, 9:30 AM – 6:30 PM IST · 24/7 for urgent traveller support",
  social: {
    facebook: "https://facebook.com/planourtravel",
    instagram: "https://instagram.com/planourtravel",
    twitter: "https://twitter.com/planourtravel",
    linkedin: "https://linkedin.com/company/planourtravel",
    youtube: "https://youtube.com/@planourtravel",
    pinterest: "https://pinterest.com/planourtravel",
  },
  stats: [
    // Calculated so it always matches the "founded" year above.
    { label: "Years planning trips", value: new Date().getFullYear() - 2012, suffix: "+" },
    { label: "Destination guides", value: 17, suffix: "" },
    { label: "Destinations covered", value: 60, suffix: "+" },
    { label: "Ready-made itineraries", value: 280, suffix: "+" },
  ],
  trustBadges: [
    "Registered Pvt. Ltd. Company",
    "Secure Payment Gateway",
    "24/7 Traveller Support",
    "Handpicked Local Experiences",
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "India Tours",
    href: "/packages/india-tours",
  },
  {
    label: "International",
    href: "/packages/international-tours",
  },
  { label: "Yoga Programs", href: "/packages/yoga-retreats" },
  { label: "Luxury Trains", href: "/packages/luxury-trains" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const packageCategories = [
  {
    slug: "india-tours",
    label: "India Tours",
    description: "Golden Triangle classics, Himalayan pilgrimages and coastal escapes across India.",
  },
  {
    slug: "international-tours",
    label: "International Tours",
    description: "Dubai, Thailand, Singapore, Mauritius and Malaysia: short breaks abroad with flights, hotels and visas sorted.",
  },
  {
    slug: "yoga-retreats",
    label: "Yoga Retreats",
    description: "Certified yoga teacher training and wellness retreats in the Himalayas.",
  },
  {
    slug: "luxury-trains",
    label: "Luxury Trains",
    description: "Palace on Wheels and other iconic luxury rail journeys across Rajasthan.",
  },
  {
    slug: "honeymoon",
    label: "Honeymoon",
    description: "Romantic escapes handpicked for newlyweds, in India and abroad.",
  },
  {
    slug: "spiritual-tours",
    label: "Spiritual & Pilgrimage",
    description: "Ayodhya, Varanasi, Prayagraj and other sacred circuits across India.",
  },
] as const;

export type PackageCategorySlug = (typeof packageCategories)[number]["slug"];

// Dedicated tab/hub pages for individual destination circuits, appended here
// as each one is built out (see lib/data/packages/*.ts).
export const themeTours = [
  { label: "Golden Triangle Tour", href: "/golden-triangle-tour" },
  { label: "Rajasthan Tour Packages", href: "/rajasthan-tour-packages" },
  { label: "Char Dham Yatra", href: "/char-dham-yatra" },
  { label: "Do Dham Yatra", href: "/do-dham-yatra" },
  { label: "Kashmir Tour Packages", href: "/kashmir-tour-packages" },
  { label: "Sikkim Tour Packages", href: "/sikkim-tour-packages" },
  { label: "Goa Tour Packages", href: "/goa-tour-packages" },
  { label: "Kerala Tour Packages", href: "/kerala-tour-packages" },
  { label: "Tamil Nadu Tour Packages", href: "/tamil-nadu-tour-packages" },
  { label: "Jyotirlinga Yatra", href: "/jyotirlinga-yatra" },
  { label: "Leh Ladakh Tour Packages", href: "/leh-ladakh-tour-packages" },
  { label: "Buddhist Circuit Tour", href: "/buddhist-circuit-tour" },
  { label: "Himachal Tour Packages", href: "/himachal-tour-packages" },
  { label: "Nepal Tour Packages", href: "/nepal-tour-packages" },
  { label: "Uttarakhand Tour Packages", href: "/uttarakhand-tour-packages" },
  { label: "Yoga Retreat Packages", href: "/yoga-retreat-packages" },
  { label: "Andaman & Lakshadweep", href: "/andaman-lakshadweep-packages" },
] as const;

export const footerLinks = {
  corporate: [
    { label: "About Us", href: "/about" },
    { label: "Why Plan Our Travel", href: "/about#why-us" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/contact" },
    { label: "NGO Initiative", href: "/ngo" },
  ],
  services: [
    { label: "Flight Booking", href: "/flight-booking" },
    { label: "Hotel Booking", href: "/hotel-booking" },
    { label: "Visa Assistance", href: "/visa-assistance" },
    { label: "Custom Itineraries", href: "/custom-itineraries" },
    { label: "Group & Corporate Tours", href: "/contact" },
  ],
  packages: packageCategories.map((c) => ({
    label: c.label,
    href: `/packages/${c.slug}`,
  })),
  customerCare: [
    { label: "FAQs", href: "/faq" },
    { label: "Best Time to Visit", href: "/best-time-to-visit" },
    { label: "Char Dham Dates 2027", href: "/char-dham-opening-dates-2027" },
    { label: "Amarnath Dates 2027", href: "/amarnath-yatra-2027-dates" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
} as const;
