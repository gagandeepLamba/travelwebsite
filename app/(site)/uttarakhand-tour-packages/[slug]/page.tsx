import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { uttarakhandSlugs } from "@/lib/data/packages/uttarakhand";

const route = createThemeDetailRoute({
  themePath: "uttarakhand-tour-packages",
  themeLabel: "Uttarakhand Tour Packages",
  slugs: uttarakhandSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
