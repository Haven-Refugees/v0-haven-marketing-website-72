"use client"

import { Fragment } from "react"
import { useTranslation } from "@/lib/i18n"

const HEADLINE = "{Canadians} helping {refugees} learn {English and French}"
const HIGHLIGHT_CLASSES = ["hn-hero-mark-coral", "hn-hero-mark-purple", "hn-hero-mark-blue"]

function Headline({ text }: { text: string }) {
  const parts = text.split(/\{([^}]+)\}/)
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>
        const className = HIGHLIGHT_CLASSES[(i - 1) / 2]
        return (
          <span key={i} className={className}>
            {part}
          </span>
        )
      })}
    </>
  )
}

export function HomeNewHero() {
  const { t } = useTranslation()

  return (
    <section className="hn-hero" aria-labelledby="hn-hero-title">
      <div className="hn-container hn-hero-inner">
        <p className="hn-hero-pill">
          <span className="hn-hero-pill-long">{t("Trusted by 20,000+ newcomers and volunteers across Canada")}</span>
          <span className="hn-hero-pill-short">{t("Trusted by 20,000+ newcomers and volunteers")}</span>
        </p>

        <h1 id="hn-hero-title" className="hn-hero-title">
          <Headline text={t(HEADLINE)} />
        </h1>

        <p className="hn-hero-sub">
          {t(
            "Haven helps refugees learn our languages and meet Canadians. Teachers lead classes. Volunteers meet for conversation practice.",
          )}
        </p>

        <div className="hn-hero-actions">
          <a href="https://app.findhaven.org/signup?usertype=local" className="hn-hero-btn hn-hero-btn-help">
            {t("I want to help")}
          </a>
          <a href="https://app.findhaven.org/signup?usertype=newcomer" className="hn-hero-btn hn-hero-btn-need">
            {t("I need help")}
          </a>
        </div>
      </div>
    </section>
  )
}
