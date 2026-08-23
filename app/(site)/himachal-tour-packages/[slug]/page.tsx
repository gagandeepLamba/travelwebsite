import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { himachalSlugs } from "@/lib/data/packages/himachal";

const route = createThemeDetailRoute({
  themePath: "himachal-tour-packages",
  themeLabel: "Himachal Tour Packages",
  slugs: himachalSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
