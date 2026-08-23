import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { doDhamSlugs } from "@/lib/data/packages/do-dham";

const route = createThemeDetailRoute({
  themePath: "do-dham-yatra",
  themeLabel: "Do Dham Yatra",
  slugs: doDhamSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
