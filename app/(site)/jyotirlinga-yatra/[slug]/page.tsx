import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { jyotirlingaSlugs } from "@/lib/data/packages/jyotirlinga";

const route = createThemeDetailRoute({
  themePath: "jyotirlinga-yatra",
  themeLabel: "Jyotirlinga Yatra",
  slugs: jyotirlingaSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
