import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { yogaSlugs } from "@/lib/data/packages/yoga";

const route = createThemeDetailRoute({
  themePath: "yoga-retreat-packages",
  themeLabel: "Yoga Retreat Packages",
  slugs: yogaSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
