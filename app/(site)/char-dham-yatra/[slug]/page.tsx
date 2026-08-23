import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { charDhamSlugs } from "@/lib/data/packages/char-dham";

const route = createThemeDetailRoute({
  themePath: "char-dham-yatra",
  themeLabel: "Char Dham Yatra",
  slugs: charDhamSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
