import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { PopularDishes } from "@/components/home/popular-dishes"
import { InstagramSection } from "@/components/home/instagram-section"
import { ReviewsSection } from "@/components/home/reviews-section"
import { HoursSection } from "@/components/home/hours-section"
import { MapSection } from "@/components/home/map-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PopularDishes />
      <InstagramSection />
      <ReviewsSection />
      <HoursSection />
      <MapSection />
    </>
  )
}
