import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import MissionVisionSection from "@/components/mission-vision-section"
import AboutSection from "@/components/about-section"
import CoursesSection from "@/components/courses-section"
import ReviewsSection from "@/components/reviews-section"
import SocialSection from "@/components/social-section"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MissionVisionSection />
      <AboutSection />
      <CoursesSection />
      <ReviewsSection />
      <SocialSection />
      <Footer />
    </div>
  )
}
