import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { kashmirSlugs } from "@/lib/data/packages/kashmir";

const route = createThemeDetailRoute({
  themePath: "kashmir-tour-packages",
  themeLabel: "Kashmir Tour Packages",
  slugs: kashmirSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
