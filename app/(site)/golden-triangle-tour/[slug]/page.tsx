import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { goldenTriangleSlugs } from "@/lib/data/packages/golden-triangle";

const route = createThemeDetailRoute({
  themePath: "golden-triangle-tour",
  themeLabel: "Golden Triangle Tour",
  slugs: goldenTriangleSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
