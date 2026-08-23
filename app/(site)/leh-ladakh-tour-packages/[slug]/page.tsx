import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { lehLadakhSlugs } from "@/lib/data/packages/leh-ladakh";

const route = createThemeDetailRoute({
  themePath: "leh-ladakh-tour-packages",
  themeLabel: "Leh Ladakh Tour Packages",
  slugs: lehLadakhSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
