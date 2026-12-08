import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { AchievementsSection } from "@/components/home/achievements-section";
import { SpecialityTours } from "@/components/home/speciality-tours";
import { QuoteSection } from "@/components/home/quote-section";
import { FeaturedPackages } from "@/components/home/featured-packages";
import { BestSellingPackages } from "@/components/home/best-selling-packages";
import { InternationalPackages } from "@/components/home/international-packages";
import { RecommendedPackages } from "@/components/home/recommended-packages";
import { ComparisonSection } from "@/components/home/comparison-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { BlogPreview } from "@/components/home/blog-preview";
import { CtaBanner } from "@/components/home/cta-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { homepageSchema } from "@/lib/seo/schema";
import { getPackageBySlug, getPackagesByCategory } from "@/lib/data/packages";
import type { TourPackage } from "@/lib/types";

// The tours visible on the homepage (best sellers + the "All" tab of the
// featured grid), for the structured-data ItemList.
const homepageTours: TourPackage[] = [
  ...["ayodhya-varanasi-prayagraj", "char-dham-yatra", "yoga-teacher-training-rishikesh", "royal-rajasthan-tour"]
    .map((slug) => getPackageBySlug(slug))
    .filter((pkg): pkg is TourPackage => pkg !== undefined),
  ...getPackagesByCategory().slice(0, 6),
].filter((pkg, i, all) => all.findIndex((p) => p.slug === pkg.slug) === i);

export const metadata: Metadata = {
  title: "India Tour Packages, International Holidays & Yoga Retreats",
  description:
    "Golden Triangle, Rajasthan, Kashmir, Kerala, Char Dham and 15+ more ready-made itineraries, plus international getaways and Rishikesh yoga retreats — book with a registered Delhi travel company, or ask us for a fully custom itinerary.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homepageSchema(homepageTours)} />
      <Hero />
      <AchievementsSection />
      <FeaturedPackages />
      <BestSellingPackages />
      <InternationalPackages />
      <SpecialityTours />
      <RecommendedPackages />
      <QuoteSection />
      <ComparisonSection />
      <TestimonialsSection />
      <BlogPreview />
      <CtaBanner />
    </>
  );
}
