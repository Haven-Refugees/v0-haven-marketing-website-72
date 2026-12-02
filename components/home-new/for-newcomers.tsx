"use client"

import { useRef } from "react"
import { Check, ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const LEARN_MORE_URL = "https://www.findhaven.org/en/for-newcomers"

const PROGRAMS = [
  {
    tone: "purple",
    title: "Classes and conversations",
    price: "From $2.50 a class",
    text: "Online classes with professional teachers, plus weekly conversations with Canadian volunteers.",
    items: [
      "Individual and small-group classes (max 4 students)",
      "English only (for now)",
      "20 weeks, about 6 hours a week",
      "Beginner to advanced (CLB 1 to 8)",
    ],
    cta: "Apply to the program",
    href: "https://app.findhaven.org/",
  },
  {
    tone: "white",
    title: "Just conversations",
    price: "Free",
    text: "Meet friendly Canadian volunteers and practise speaking through everyday conversations, at your own pace.",
    items: ["English or French", "About 30 minutes a week", "Meet as often as you like"],
    cta: "Start practising",
    href: "https://app.findhaven.org/signup?usertype=newcomer",
  },
]

const CARD_GAP = 14

export function HomeNewForNewcomers() {
  const { t } = useTranslation()
  const rowRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const row = rowRef.current
    const card = row?.firstElementChild as HTMLElement | null
    if (!row || !card) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dir = getComputedStyle(row).direction === "rtl" ? -1 : 1
    row.scrollBy({ left: direction * dir * (card.offsetWidth + CARD_GAP), behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <section id="newcomers" className="hn-nc" aria-labelledby="hn-nc-title">
      <div className="hn-container">
        <p className="hn-eyebrow hn-nc-eyebrow">{t("For Newcomers")}</p>
        <h2 id="hn-nc-title" className="hn-nc-title">
          {t("Speak with Canadian volunteers. Study with professional teachers.")}
        </h2>

        <div ref={rowRef} className="hn-nc-cards">
          {PROGRAMS.map((program) => (
            <article key={program.title} className={`hn-nc-card hn-nc-card-${program.tone}`}>
              <h3 className="hn-nc-card-title">{t(program.title)}</h3>
              <p className="hn-nc-price">{t(program.price)}</p>
              <p className="hn-nc-text">{t(program.text)}</p>
              <ul className="hn-nc-list">
                {program.items.map((item) => (
                  <li key={item}>
                    <Check size={20} strokeWidth={2.25} aria-hidden="true" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
              <div className="hn-nc-actions">
                <a href={program.href} className="hn-nc-btn">
                  {t(program.cta)}
                </a>
                <a href={LEARN_MORE_URL} className="hn-nc-link">
                  {t("Learn more")}
                  <span className="sr-only">
                    {": "}
                    {t(program.title)}
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="hn-nc-arrows">
          <button
            type="button"
            className="hn-nc-arrow hn-nc-arrow-prev"
            aria-label={t("Previous program")}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hn-nc-arrow hn-nc-arrow-next"
            aria-label={t("Next program")}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>

        <figure className="hn-nc-quote">
          <img src="/images/home-new/people/iryna.jpg" alt="" width={264} height={352} className="hn-nc-quote-photo" />
          <div>
            <blockquote className="hn-nc-quote-text">
              <p>
                {"\u201C"}
                {t(
                  "I now talk with four Canadians on Haven. I'm so grateful to them for the opportunity to talk and for their patience with my English!",
                )}
                {"\u201D"}
              </p>
            </blockquote>
            <figcaption className="hn-nc-quote-caption">
              <strong>Iryna</strong>
              {t(", newcomer from Ukraine")}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
