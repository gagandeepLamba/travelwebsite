import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { tamilNaduSlugs } from "@/lib/data/packages/tamil-nadu";

const route = createThemeDetailRoute({
  themePath: "tamil-nadu-tour-packages",
  themeLabel: "Tamil Nadu Tour Packages",
  slugs: tamilNaduSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
