import type { Metadata } from "next";
import { NotFoundContent } from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// 404 for URLs that match no route at all.
export default function NotFound() {
  return <NotFoundContent />;
}
