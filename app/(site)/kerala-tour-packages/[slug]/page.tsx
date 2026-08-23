import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { keralaSlugs } from "@/lib/data/packages/kerala";

const route = createThemeDetailRoute({
  themePath: "kerala-tour-packages",
  themeLabel: "Kerala Tour Packages",
  slugs: keralaSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
