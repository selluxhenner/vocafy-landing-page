import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { FeaturesSection } from "@/components/features-section"
import { SeoSections } from "@/components/seo-sections"
import { BenefitsSection } from "@/components/benefits-section"
import { StorySection } from "@/components/story-section"
import { ReviewsSection } from "@/components/reviews-section"
import { InstagramSection } from "@/components/instagram-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { JsonLd } from "@/components/json-ld"
import { faqPageSchema } from "@/lib/structured-data"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* FAQPage schema lives here because the homepage visibly renders all FAQs */}
      <JsonLd data={faqPageSchema()} />
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        {/* Keyword-rich content sections: vocabulary learning, tests & practice, language learning */}
        <SeoSections />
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
