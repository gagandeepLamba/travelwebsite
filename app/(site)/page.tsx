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

export const metadata: Metadata = {
  title: "India Tour Packages, International Holidays & Yoga Retreats",
  description:
    "Golden Triangle, Rajasthan, Kashmir, Kerala, Char Dham and 15+ more ready-made itineraries, plus international getaways and Rishikesh yoga retreats — book with a government-registered travel agency, or ask us for a fully custom itinerary.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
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
