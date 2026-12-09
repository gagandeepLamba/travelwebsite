import { NotFoundContent } from "@/components/layout/not-found-content";

// 404 for pages inside the site (notFound() calls), shown with the header and footer.
export default function SiteNotFound() {
  return <NotFoundContent />;
}
