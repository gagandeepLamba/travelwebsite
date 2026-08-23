import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { buddhistCircuitSlugs } from "@/lib/data/packages/buddhist-circuit";

const route = createThemeDetailRoute({
  themePath: "buddhist-circuit-tour",
  themeLabel: "Buddhist Circuit Tour",
  slugs: buddhistCircuitSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
