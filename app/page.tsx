import { HeroSection } from "@/components/home/hero-section"
import { FeaturedReviews } from "@/components/home/featured-reviews"
import { AboutSection } from "@/components/home/about-section"
import { AccommodationsPreview } from "@/components/home/accommodations-preview"
import { MemberLogos } from "@/components/home/member-logos"
import { PhotoGrid } from "@/components/home/photo-grid"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedReviews />
      <MemberLogos />
      <AccommodationsPreview />
      <PhotoGrid />
    </>
  )
}
