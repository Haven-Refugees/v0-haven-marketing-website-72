import type { Metadata } from "next"
import { HomeNewHeader } from "@/components/home-new/header"
import { HomeNewHero } from "@/components/home-new/hero"
import { HomeNewTrustBand } from "@/components/home-new/trust-band"
import { HomeNewHowItWorks } from "@/components/home-new/how-it-works"
import { HomeNewForCanadians } from "@/components/home-new/for-canadians"
import { HomeNewForNewcomers } from "@/components/home-new/for-newcomers"
import { HomeNewVideos } from "@/components/home-new/videos"
import { HomeNewFaq } from "@/components/home-new/faq"
import { HomeNewVision } from "@/components/home-new/vision"
import { HomeNewClosingCta } from "@/components/home-new/closing-cta"
import { HomeNewFooter } from "@/components/home-new/footer"
import "@/components/home-new/home-new.css"

export const metadata: Metadata = {
  title: "Haven | Refugee Resettlement Canada",
  description:
    "Haven is a registered Canadian charity that makes it easier for Canadians to help refugees start life in Canada through language practice, networking, and community building.",
  robots: { index: false, follow: false },
}

export default function HomeNewPage() {
  return (
    <div className="hn">
      <HomeNewHeader />
      <main>
        <HomeNewHero />
        <HomeNewTrustBand />
        <HomeNewHowItWorks />
        <HomeNewForCanadians />
        <HomeNewForNewcomers />
        <HomeNewVideos />
        <HomeNewFaq />
        <HomeNewVision />
        <HomeNewClosingCta />
      </main>
      <HomeNewFooter />
    </div>
  )
}
