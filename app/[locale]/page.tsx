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
import { HelpAssistant } from "@/components/help-assistant/help-assistant"
import "@/components/home-new/home-new.css"

export default function HomePage() {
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
      <HelpAssistant />
    </div>
  )
}
