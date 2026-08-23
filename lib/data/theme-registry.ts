import { goldenTriangleSlugs } from "@/lib/data/packages/golden-triangle";
import { rajasthanSlugs } from "@/lib/data/packages/rajasthan";
import { charDhamSlugs } from "@/lib/data/packages/char-dham";
import { doDhamSlugs } from "@/lib/data/packages/do-dham";
import { kashmirSlugs } from "@/lib/data/packages/kashmir";
import { sikkimSlugs } from "@/lib/data/packages/sikkim";
import { goaSlugs } from "@/lib/data/packages/goa";
import { keralaSlugs } from "@/lib/data/packages/kerala";
import { tamilNaduSlugs } from "@/lib/data/packages/tamil-nadu";
import { jyotirlingaSlugs } from "@/lib/data/packages/jyotirlinga";
import { lehLadakhSlugs } from "@/lib/data/packages/leh-ladakh";
import { buddhistCircuitSlugs } from "@/lib/data/packages/buddhist-circuit";
import { himachalSlugs } from "@/lib/data/packages/himachal";
import { nepalSlugs } from "@/lib/data/packages/nepal";
import { uttarakhandSlugs } from "@/lib/data/packages/uttarakhand";
import { yogaSlugs } from "@/lib/data/packages/yoga";
import { andamanLakshadweepSlugs } from "@/lib/data/packages/andaman-lakshadweep";

export interface ThemeEntry {
  path: string;
  label: string;
  slugs: readonly string[];
}

// Order matters: char-dham-yatra is listed before do-dham-yatra so the two
// packages they share resolve to their canonical char-dham-yatra URL.
export const themeRegistry: ThemeEntry[] = [
  { path: "golden-triangle-tour", label: "Golden Triangle Tour", slugs: goldenTriangleSlugs },
  { path: "rajasthan-tour-packages", label: "Rajasthan Tour Packages", slugs: rajasthanSlugs },
  { path: "char-dham-yatra", label: "Char Dham Yatra", slugs: charDhamSlugs },
  { path: "do-dham-yatra", label: "Do Dham Yatra", slugs: doDhamSlugs },
  { path: "kashmir-tour-packages", label: "Kashmir Tour Packages", slugs: kashmirSlugs },
  { path: "sikkim-tour-packages", label: "Sikkim Tour Packages", slugs: sikkimSlugs },
  { path: "goa-tour-packages", label: "Goa Tour Packages", slugs: goaSlugs },
  { path: "kerala-tour-packages", label: "Kerala Tour Packages", slugs: keralaSlugs },
  { path: "tamil-nadu-tour-packages", label: "Tamil Nadu Tour Packages", slugs: tamilNaduSlugs },
  { path: "jyotirlinga-yatra", label: "Jyotirlinga Yatra", slugs: jyotirlingaSlugs },
  { path: "leh-ladakh-tour-packages", label: "Leh Ladakh Tour Packages", slugs: lehLadakhSlugs },
  { path: "buddhist-circuit-tour", label: "Buddhist Circuit Tour", slugs: buddhistCircuitSlugs },
  { path: "himachal-tour-packages", label: "Himachal Tour Packages", slugs: himachalSlugs },
  { path: "nepal-tour-packages", label: "Nepal Tour Packages", slugs: nepalSlugs },
  { path: "uttarakhand-tour-packages", label: "Uttarakhand Tour Packages", slugs: uttarakhandSlugs },
  { path: "yoga-retreat-packages", label: "Yoga Retreat Packages", slugs: yogaSlugs },
  { path: "andaman-lakshadweep-packages", label: "Andaman & Lakshadweep Packages", slugs: andamanLakshadweepSlugs },
];

export function getThemeForSlug(slug: string): ThemeEntry | undefined {
  return themeRegistry.find((theme) => theme.slugs.includes(slug));
}

export function getPackageHref(slug: string): string {
  const theme = getThemeForSlug(slug);
  return theme ? `/${theme.path}/${slug}` : `/packages/${slug}`;
}
