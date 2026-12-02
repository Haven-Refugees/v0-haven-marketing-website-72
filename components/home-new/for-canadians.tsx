"use client"

import { Fragment, useState, type ComponentType } from "react"
import {
  Briefcase,
  CalendarClock,
  ChevronDown,
  Home,
  MessagesSquare,
  SlidersHorizontal,
  Sun,
  Tv,
  Utensils,
  type LucideProps,
} from "lucide-react"
import { useTranslation } from "@/lib/i18n"

type Point = {
  icon: ComponentType<LucideProps>
  title: string
  text: string
  chips?: boolean
}

const POINTS: Point[] = [
  {
    icon: CalendarClock,
    title: "Help as often as you'd like",
    text: "No minimum requirements. Start with one 30-minute video call. Most matches meet once a week.",
  },
  {
    icon: MessagesSquare,
    title: "A conversation partner, not a teacher",
    text: "Talk about daily life, work or your city. Haven's conversation guides are there if you ever need ideas.",
    chips: true,
  },
  {
    icon: SlidersHorizontal,
    title: "You're in control",
    text: "Choose who you talk to and when. Start helping and take a break whenever you want to.",
  },
]

const CHIPS = [
  { label: "Best restaurants in town", icon: Utensils, tone: "coral" },
  { label: "Job interview practice", icon: Briefcase, tone: "blue" },
  { label: "Life back home", icon: Home, tone: "lilac" },
  { label: "Weekend plans", icon: Sun, tone: "yellow" },
  { label: "Favourite shows", icon: Tv, tone: "green" },
]

const WAITING_LINE = "{340 newcomers} are waiting to meet a volunteer right now."

function WaitingText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\{([^}]+)\}/).map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}

export function HomeNewForCanadians() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="hn-ca hn-section" aria-labelledby="hn-ca-title">
      <div className="hn-container hn-ca-grid">
        <div className="hn-ca-main">
          <p className="hn-eyebrow">{t("For Canadians")}</p>
          <h2 id="hn-ca-title" className="hn-heading hn-ca-title">
            {t("Helping is easier than you think.")}
          </h2>

          <ul className="hn-ca-points">
            {POINTS.map((point, i) => {
              const Icon = point.icon
              const open = openIndex === i
              const bodyId = `hn-ca-point-${i}`
              return (
                <li key={point.title} className="hn-ca-point" data-open={open}>
                  <span className="hn-ca-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <div className="hn-ca-point-content">
                    <h3 className="hn-ca-point-title">
                      <span className="hn-ca-title-static">{t(point.title)}</span>
                      <button
                        type="button"
                        className="hn-ca-toggle"
                        aria-expanded={open}
                        aria-controls={bodyId}
                        onClick={() => setOpenIndex(open ? -1 : i)}
                      >
                        <span>{t(point.title)}</span>
                        <ChevronDown size={20} aria-hidden="true" className="hn-ca-chevron" />
                      </button>
                    </h3>
                    <div id={bodyId} className="hn-ca-point-body">
                      <p className="hn-ca-point-text">{t(point.text)}</p>
                      {point.chips && (
                        <ul className="hn-ca-chips">
                          {CHIPS.map((chip) => {
                            const ChipIcon = chip.icon
                            return (
                              <li key={chip.label} className={`hn-ca-chip hn-ca-chip-${chip.tone}`}>
                                <ChipIcon size={14} aria-hidden="true" />
                                {t(chip.label)}
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <p className="hn-ca-live">
            <span className="hn-ca-live-dot" aria-hidden="true" />
            <span>
              <WaitingText text={t(WAITING_LINE)} />
            </span>
          </p>

          <a href="https://app.findhaven.org/signup?usertype=local" className="hn-btn hn-btn-primary hn-btn-lg hn-ca-btn">
            {t("Become a volunteer")}
          </a>
        </div>

        <div className="hn-ca-testimonials">
          <p>{t("Testimonials coming soon")}</p>
        </div>
      </div>
    </section>
  )
}
