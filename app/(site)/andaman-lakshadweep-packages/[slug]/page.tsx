import { createThemeDetailRoute } from "@/lib/data/theme-detail-route";
import { andamanLakshadweepSlugs } from "@/lib/data/packages/andaman-lakshadweep";

const route = createThemeDetailRoute({
  themePath: "andaman-lakshadweep-packages",
  themeLabel: "Andaman & Lakshadweep Packages",
  slugs: andamanLakshadweepSlugs,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
