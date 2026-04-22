import { HeroSection } from "@/components/home/HeroSection";
import { TrendingCategories } from "@/components/home/TrendingCategories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandStory } from "@/components/home/BrandStory";
import { CharitySection } from "@/components/home/CharitySection";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrendingCategories />
      <FeaturedProducts />
      <BrandStory />
      <CharitySection />
      <Testimonials />
    </>
  );
}
