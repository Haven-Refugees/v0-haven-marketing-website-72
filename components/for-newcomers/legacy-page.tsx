import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewcomersHero } from "@/components/newcomers/hero"
import { ChooseYourPath } from "@/components/newcomers/choose-your-path"
import { HavenLanguageProgram } from "@/components/newcomers/haven-language-program"
import { HavenConnect } from "@/components/newcomers/haven-connect"
import { Eligibility } from "@/components/newcomers/eligibility"
import { NewcomersFaq } from "@/components/newcomers/faq"
import { NewcomersCta } from "@/components/newcomers/cta"

/** The For Newcomers page as it was before the redesign, still served in French, Arabic, Spanish and Farsi. */
export function LegacyNewcomersPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <NewcomersHero />
        <ChooseYourPath />
        <HavenLanguageProgram />
        <HavenConnect />
        <Eligibility />
        <NewcomersFaq />
        <NewcomersCta />
      </main>
      <Footer />
    </>
  )
}
