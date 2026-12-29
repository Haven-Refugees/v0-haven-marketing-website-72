import type { Locale } from "@/lib/i18n-config"
import { formatFullDate, type DispatchT } from "@/lib/dispatch/i18n"

function ArrowIcon() {
  return (
    <svg className="dp-arrow-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ArticleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5" />
      <path d="M10 13h6M10 17h6" />
    </svg>
  )
}

function HeadphonesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14h3v6H5a1 1 0 0 1-1-1z" />
      <path d="M20 14h-3v6h2a1 1 0 0 0 1-1z" />
    </svg>
  )
}

// Outlet names are proper names and stay untranslated.
const PRESS = [
  {
    outlet: "About Amazon · AWS",
    date: "2026-11-19",
    icon: "article" as const,
    title: "Haven named an AWS Imagine Grant recipient",
    body: "AWS recognized Haven in its Go Further, Faster category, with funding, cloud credits and technical support to help bring Haven’s language program to refugees across Canada.",
    link: {
      label: "Read the article",
      href: "https://www.aboutamazon.ca/news/aws/aws-imagine-grant-recipients-in-canada-to-serve-the-greater-good-with-tech",
    },
    french:
      "https://www.aboutamazon.ca/fr/actualites/aws/les-laureats-canadiens-du-programme-aws-imagine-grant-mettent-la-technologie-au-service-du-bien-commun",
  },
  {
    outlet: "CBC Radio · Let’s Go",
    date: "2026-09-25",
    icon: "audio" as const,
    title: "Local app helps newcomers with language learning",
    body: "Haven founder Victor Lal joined host Sabrina Marandola to talk about how newcomers build their language skills through conversation and connection.",
    link: {
      label: "Listen to the interview",
      href: "https://www.cbc.ca/listen/live-radio/1-383-lets-go/clip/16239678-local-app-helps-newcomers-language-learning",
    },
  },
]

export function Press({ locale, t }: { locale: Locale; t: DispatchT }) {
  return (
    <section className="dp-press" aria-labelledby="dp-press-title">
      <div className="dp-press-inner">
        <div className="dp-press-head">
          <p className="dp-eyebrow">{t("In the press")}</p>
          <h2 id="dp-press-title" className="dp-section-title dp-press-title">
            {t("Haven in the news")}
          </h2>
        </div>
        <div className="dp-press-grid">
          {PRESS.map((item) => (
            <article key={item.title} className="dp-press-card">
              <div className="dp-press-source">
                <span className={`dp-press-icon dp-press-icon-${item.icon}`}>
                  {item.icon === "article" ? <ArticleIcon /> : <HeadphonesIcon />}
                </span>
                <div className="dp-press-source-text">
                  <span className="dp-press-outlet" lang="en" dir="ltr">
                    {item.outlet}
                  </span>
                  <span className="dp-press-date">{formatFullDate(item.date, locale)}</span>
                </div>
              </div>
              <h3 className="dp-press-card-title">{t(item.title)}</h3>
              <p className="dp-press-body">{t(item.body)}</p>
              <div className="dp-press-links">
                <a className="dp-press-link" href={item.link.href}>
                  {t(item.link.label)} <ArrowIcon />
                </a>
                {item.french && (
                  <a className="dp-press-link dp-press-link-alt" href={item.french} lang="fr" hrefLang="fr">
                    Lire en français
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
