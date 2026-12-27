import { BestSellersRail } from "@/components/home/best-sellers-rail";
import { CategoryMosaic } from "@/components/home/category-mosaic";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { Gallery } from "@/components/home/gallery";
import { Hero } from "@/components/home/hero";
import { HouseStory } from "@/components/home/house-story";
import { LifestyleBanner } from "@/components/home/lifestyle-banner";
import { NewArrivals } from "@/components/home/new-arrivals";
import { Newsletter } from "@/components/home/newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewArrivals />
      <FeaturedCollections />
      <BestSellersRail />
      <HouseStory />
      <CategoryMosaic />
      <LifestyleBanner />
      <Gallery />
      <Newsletter />
    </>
  );
}
