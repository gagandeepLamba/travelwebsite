import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { rajasthanSlugs } from "@/lib/data/packages/rajasthan";

const route = createThemeDetailRoute({
  themePath: "rajasthan-tour-packages",
  themeLabel: "Rajasthan Tour Packages",
  slugs: rajasthanSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
