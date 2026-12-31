import type { Metadata } from "next"
import { getDictionary } from "@/lib/get-dictionary"
import { SITE_URL } from "@/lib/dispatch/config"
import { HomeNewFooter } from "@/components/home-new/footer"
import { Header } from "@/components/header"
import { Hero, TrustBanner } from "@/components/for-newcomers/hero"
import { BestWay, ChooseHowToLearn } from "@/components/for-newcomers/ways-to-learn"
import { LanguageProgram } from "@/components/for-newcomers/program"
import { Conversations, Teachers } from "@/components/for-newcomers/people"
import { ClosingBanner, Eligibility, Faq, Topics } from "@/components/for-newcomers/closing-sections"
import { PAGE_LOCALES, SIGNUP_URL, type PageLocale } from "@/components/for-newcomers/data"
import { LegacyNewcomersPage } from "@/components/for-newcomers/legacy-page"
import "@/components/home-new/home-new.css"
import "@/components/for-newcomers/for-newcomers.css"

const pageUrl = (locale: PageLocale) => `${SITE_URL}/${locale}/for-newcomers`

function isPageLocale(locale: string): locale is PageLocale {
  return (PAGE_LOCALES as readonly string[]).includes(locale)
}

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isPageLocale(locale)) {
    return {
      title: "For Newcomers | Haven",
      description:
        "Haven helps newcomers and refugees in Canada practice English and French, build professional networks, and connect with welcoming Canadians.",
    }
  }
  const dictionary = await getDictionary(locale)
  const t = (key: string) => dictionary[key] || key

  return {
    title: t("For Newcomers | Haven"),
    description: t(
      "Practise English or French for free with Canadian volunteers, or join small online classes with professional teachers. For refugees and newcomers in Canada.",
    ),
    alternates: {
      canonical: pageUrl(locale),
      languages: {
        en: pageUrl("en"),
        uk: pageUrl("uk"),
        "x-default": pageUrl("en"),
      },
    },
  }
}

export default async function ForNewcomersPage({ params }: Props) {
  const { locale } = await params
  // The new design is in English and Ukrainian; other languages keep the previous page until it is translated.
  if (!isPageLocale(locale)) return <LegacyNewcomersPage />

  const dictionary = await getDictionary(locale)
  const skipLabel = dictionary["Skip to main content"] || "Skip to main content"

  return (
    <div className="nc bg-white font-body text-nc-ink">
      <a
        href="#main"
        className="absolute left-4 top-[-80px] z-[60] rounded-full bg-nc-ink px-5 py-3 font-body text-[15px] font-bold text-white no-underline focus:top-3 focus:text-white"
      >
        {skipLabel}
      </a>
      <Header joinHref={SIGNUP_URL} />
      <main id="main" tabIndex={-1} className="pt-[var(--header-h)]">
        <Hero />
        <TrustBanner />
        <BestWay />
        <ChooseHowToLearn />
        <LanguageProgram />
        <Teachers />
        <Conversations />
        <Topics />
        <Eligibility />
        <Faq />
        <ClosingBanner />
      </main>
      <div className="hn">
        <HomeNewFooter />
      </div>
    </div>
  )
}
