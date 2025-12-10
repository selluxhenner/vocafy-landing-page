import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { BenefitsSection } from "@/components/benefits-section"
import { StorySection } from "@/components/story-section"
import { ReviewsSection } from "@/components/reviews-section"
import { InstagramSection } from "@/components/instagram-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

export default function Page() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <BenefitsSection />
        <StorySection />
        <ReviewsSection />
        <InstagramSection />
        <NewsletterSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  )
}
