import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SectionNewcomers } from "@/components/section-newcomers"
import { SectionCanadians } from "@/components/section-canadians"
import { HowItWorks } from "@/components/how-it-works"
import { SectionCommunity } from "@/components/section-community"
import { Testimonials } from "@/components/testimonials"
import { TeamSection } from "@/components/team-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

// Archived homepage (live until December 2026), kept for reference and not indexed
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function ArchivedHomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SectionNewcomers />
        <SectionCanadians />
        <HowItWorks />
        <SectionCommunity />
        <Testimonials />
        <TeamSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
