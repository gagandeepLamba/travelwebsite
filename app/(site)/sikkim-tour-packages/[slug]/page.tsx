import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { sikkimSlugs } from "@/lib/data/packages/sikkim";

const route = createThemeDetailRoute({
  themePath: "sikkim-tour-packages",
  themeLabel: "Sikkim Tour Packages",
  slugs: sikkimSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
