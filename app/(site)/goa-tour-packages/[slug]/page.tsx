import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { goaSlugs } from "@/lib/data/packages/goa";

const route = createThemeDetailRoute({
  themePath: "goa-tour-packages",
  themeLabel: "Goa Tour Packages",
  slugs: goaSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
