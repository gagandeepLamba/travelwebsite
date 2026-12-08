import type { TourImage, TourPackage } from "@/lib/types";
import { placeImages } from "@/lib/data/place-images";

/**
 * Picks photos for every package from the verified place photo library
 * (lib/data/place-images.ts). Every photo there was checked by eye and its
 * Unsplash caption names the place, so a package only ever shows somewhere
 * it actually goes.
 */

// Route stops that have no photo of their own borrow the nearest place that
// does — always somewhere on, or right beside, the same stop.
const ALIASES: Record<string, string[]> = {
  Agra: ["Taj Mahal", "Agra Fort"],
  "Fatehpur Sikri": ["Fatehpur Sikri"],
  "Havelock Island": ["Havelock Island", "Andaman"],
  "Neil Island": ["Neil Island", "Andaman"],
  "Port Blair": ["Port Blair", "Andaman"],
  Baratang: ["Baratang", "Andaman"],
  Kavaratti: ["Lakshadweep"],
  Agatti: ["Lakshadweep"],
  Bangaram: ["Lakshadweep"],
  Minicoy: ["Lakshadweep"],
  Turtuk: ["Turtuk", "Nubra Valley"],
  "Khardung La": ["Khardung La"],
  Gurudongmar: ["Gurudongmar Lake"],
  Yumthang: ["Lachung"],
  "Yumthang Valley": ["Lachung"],
  Lachen: ["Lachung"],
  "Baba Mandir": ["Tsomgo Lake"],
  "North Goa": ["North Goa", "Goa"],
  "South Goa": ["South Goa", "Goa"],
  Calangute: ["North Goa", "Goa"],
  Baga: ["North Goa", "Goa"],
  Candolim: ["North Goa", "Goa"],
  Anjuna: ["North Goa", "Goa"],
  Vagator: ["North Goa", "Goa"],
  "Fort Aguada": ["North Goa", "Goa"],
  Colva: ["South Goa", "Goa"],
  Palolem: ["Palolem", "South Goa", "Goa"],
  "Basilica of Bom Jesus": ["Old Goa"],
  Miramar: ["Goa"],
  "Dona Paula": ["Goa"],
  "McLeod Ganj": ["Dharamshala"],
  Kaza: ["Spiti Valley"],
  Tungnath: ["Chopta"],
  Chandrashila: ["Chopta"],
  Ghangaria: ["Valley of Flowers", "Hemkund Sahib"],
  Govindghat: ["Hemkund Sahib"],
  Kullu: ["Manali"],
  Khajjiar: ["Dalhousie"],
  Mana: ["Badrinath"],
  Bagdogra: ["Gangtok"],
  "Nathang Valley": ["Zuluk"],
  Nageshwar: ["Dwarka"],
  Tiruchanur: ["Tirupati"],
  Kanipakam: ["Tirupati"],
  Coimbatore: ["Ooty"],
  Trivandrum: ["Kovalam"],
  "Marari Beach": ["Alleppey"],
  Kumbakonam: ["Thanjavur"],
  Chidambaram: ["Thanjavur"],
  Jomsom: ["Muktinath"],
};

// The signature place for each theme, used when a package title names no
// place we have a photo of.
export const THEME_HERO: Record<string, string> = {
  "golden-triangle-tour": "Taj Mahal",
  "rajasthan-tour-packages": "Jaipur",
  "char-dham-yatra": "Kedarnath",
  "do-dham-yatra": "Badrinath",
  "kashmir-tour-packages": "Srinagar",
  "sikkim-tour-packages": "Gangtok",
  "goa-tour-packages": "Goa",
  "kerala-tour-packages": "Alleppey",
  "tamil-nadu-tour-packages": "Madurai",
  "jyotirlinga-yatra": "Kedarnath",
  "leh-ladakh-tour-packages": "Pangong Lake",
  "buddhist-circuit-tour": "Bodh Gaya",
  "himachal-tour-packages": "Manali",
  "nepal-tour-packages": "Kathmandu",
  "uttarakhand-tour-packages": "Rishikesh",
  "yoga-retreat-packages": "Rishikesh",
  "andaman-lakshadweep-packages": "Andaman",
};

export function imagesFor(place: string): TourImage[] {
  for (const key of [place, ...(ALIASES[place] ?? [])]) {
    const list = placeImages[key];
    if (list?.length) return list;
  }
  return [];
}

/**
 * One verified photo of a place, for page banners and slides. Throws at build
 * time if the place has no photo, so a banner can never silently go wrong.
 */
export function placePhoto(place: string, index = 0): TourImage {
  const list = imagesFor(place);
  if (list.length === 0) throw new Error(`No verified photo for "${place}"`);
  return list[index % list.length];
}

const titlePlaces =Object.keys(placeImages).sort((a, b) => b.length - a.length);

/** The pictured place a package is "about": named in its title, before any "from …". */
function headlinePlace(pkg: TourPackage, themePath?: string): string | undefined {
  const title = pkg.title.split(/\s+from\s+/i)[0].toLowerCase();
  const named = titlePlaces.find((p) => title.includes(p.toLowerCase()));
  if (named) return named;
  const namedStop = pkg.destinations.find((stop) => title.includes(stop.toLowerCase()) && imagesFor(stop).length > 0);
  if (namedStop) return namedStop;
  const themeHero = themePath ? THEME_HERO[themePath] : undefined;
  if (themeHero && imagesFor(themeHero).length > 0) return themeHero;
  return pkg.destinations.find((d) => imagesFor(d).length > 0);
}

/**
 * Returns the package with verified photos: a hero of its headline place and
 * a gallery of the other places on its route. Packages that share a headline
 * place rotate through its photos so they don't all look identical.
 */
export function withVerifiedImages(packages: TourPackage[], themeOf: (slug: string) => string | undefined): TourPackage[] {
  const used: Record<string, number> = {};
  return packages.map((pkg) => {
    const headline = headlinePlace(pkg, themeOf(pkg.slug));
    const heroSet = headline ? imagesFor(headline) : [];
    if (heroSet.length === 0) return pkg; // keep existing photos (international tours checked separately)

    const n = used[headline!] ?? 0;
    used[headline!] = n + 1;
    const hero = heroSet[n % heroSet.length];

    const gallery: TourImage[] = [hero];
    for (const stop of pkg.destinations) {
      const photo = imagesFor(stop).find((img) => !gallery.some((g) => g.url === img.url));
      if (photo) gallery.push(photo);
      if (gallery.length >= 4) break;
    }
    for (const extra of heroSet) {
      if (gallery.length >= 4) break;
      if (!gallery.some((g) => g.url === extra.url)) gallery.push(extra);
    }
    return { ...pkg, heroImage: hero, gallery };
  });
}
