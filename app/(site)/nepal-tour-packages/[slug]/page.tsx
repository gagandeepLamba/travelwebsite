import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { nepalSlugs } from "@/lib/data/packages/nepal";

const route = createThemeDetailRoute({
  themePath: "nepal-tour-packages",
  themeLabel: "Nepal Tour Packages",
  slugs: nepalSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
