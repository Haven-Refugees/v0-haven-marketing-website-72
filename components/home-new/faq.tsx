"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { ChevronDown } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

type QA = { q: string; a: string }

const VOLUNTEER_QUESTIONS: QA[] = [
  {
    q: "How much time does volunteering take?",
    a: "As much or as little as you want. Start with one 30-minute conversation and see where it goes.",
  },
  {
    q: "Do I need teaching experience?",
    a: "No. You’re a conversation partner, not a teacher. Haven’s conversation guides are there if you ever need ideas.",
  },
  {
    q: "What do we talk about?",
    a: "Whatever helps most: daily life, work, your city, or practice for something specific, like a job interview or a phone call. Haven’s conversation guides have ideas if you get stuck.",
  },
  {
    q: "How does Haven keep members safe?",
    a: "Every member, newcomer or volunteer, verifies their ID before joining. You choose who you talk to, and you can keep your profile invisible.",
  },
  {
    q: "How long do I have to commit?",
    a: "There’s no minimum commitment. Some matches meet once; others meet for years. You decide together.",
  },
  {
    q: "Do I need to speak another language?",
    a: "No. Conversations happen in English or French, so you only need to speak one of them.",
  },
  {
    q: "What if we can’t understand each other?",
    a: "Speak slowly, use simple words and check in often. Patience matters more than perfect grammar, and Haven’s conversation guides have tips for keeping the conversation going.",
  },
  {
    q: "Do I need to be a Canadian citizen?",
    a: "[Add your policy, e.g. whether permanent residents and international students can volunteer.]",
  },
  {
    q: "Is Haven all online?",
    a: "Conversations happen by video call, and some matches also meet in person.",
  },
  {
    q: "Does it cost anything to volunteer?",
    a: "No. Haven is free for volunteers and newcomers.",
  },
]

const NEWCOMER_QUESTIONS: QA[] = [
  {
    q: "Who can join Haven?",
    a: "Adults 18 or older who fled conflict and now live in Canada, including refugees, refugee claimants and arrivals under Canadian humanitarian programs.",
  },
  {
    q: "Who can see my profile?",
    a: "Every member verifies their ID before joining. [Add who can see a newcomer’s profile, and how to keep yours private.]",
  },
  {
    q: "Is Haven free?",
    a: "Yes. Only classes have a small fee, to make sure students commit.",
  },
  {
    q: "What if my English or French is very low?",
    a: "That’s okay. Many volunteers are happy to help at any language level.",
  },
  {
    q: "How much does the Language Program cost?",
    a: "$2.50 to $7.50 per class, depending on your situation.",
  },
]

const VISIBLE_VOLUNTEER_COUNT = 5

const TABS = [
  { id: "volunteers", label: "For volunteers" },
  { id: "newcomers", label: "For newcomers" },
] as const

type TabId = (typeof TABS)[number]["id"]

function QuestionList({ items, id }: { items: QA[]; id?: string }) {
  const { t } = useTranslation()
  return (
    <div id={id} className="hn-faq-list">
      {items.map((item, i) => (
        <details key={item.q} className="hn-faq-item" open={i === 0}>
          <summary className="hn-faq-q">
            <span>{t(item.q)}</span>
            <ChevronDown size={20} aria-hidden="true" className="hn-faq-chevron" />
          </summary>
          <p className="hn-faq-a">{t(item.a)}</p>
        </details>
      ))}
    </div>
  )
}

export function HomeNewFaq() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<TabId>("volunteers")
  const [showAll, setShowAll] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl"
    const forward = rtl ? "ArrowLeft" : "ArrowRight"
    const backward = rtl ? "ArrowRight" : "ArrowLeft"
    let next: number | null = null
    if (e.key === forward) next = (index + 1) % TABS.length
    if (e.key === backward) next = (index - 1 + TABS.length) % TABS.length
    if (e.key === "Home") next = 0
    if (e.key === "End") next = TABS.length - 1
    if (next === null) return
    e.preventDefault()
    setActiveTab(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  const volunteerItems = showAll ? VOLUNTEER_QUESTIONS : VOLUNTEER_QUESTIONS.slice(0, VISIBLE_VOLUNTEER_COUNT)
  const hiddenCount = VOLUNTEER_QUESTIONS.length - VISIBLE_VOLUNTEER_COUNT

  return (
    <section id="faq" className="hn-faq" aria-labelledby="hn-faq-title">
      <div className="hn-faq-inner">
        <h2 id="hn-faq-title" className="hn-faq-title">
          {t("Your questions, answered")}
        </h2>

        <div className="hn-faq-tabs" role="tablist" aria-label={t("Questions for")}>
          {TABS.map((tab, i) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`hn-faq-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`hn-faq-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className="hn-faq-tab"
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
              >
                {t(tab.label)}
              </button>
            )
          })}
        </div>

        <div
          id="hn-faq-panel-volunteers"
          role="tabpanel"
          aria-labelledby="hn-faq-tab-volunteers"
          hidden={activeTab !== "volunteers"}
        >
          <QuestionList items={volunteerItems} id="hn-faq-volunteer-list" />
          <button
            type="button"
            className="hn-faq-more"
            aria-expanded={showAll}
            aria-controls="hn-faq-volunteer-list"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? t("Show fewer questions") : t("Show {count} more questions").replace("{count}", String(hiddenCount))}
          </button>
        </div>

        <div
          id="hn-faq-panel-newcomers"
          role="tabpanel"
          aria-labelledby="hn-faq-tab-newcomers"
          hidden={activeTab !== "newcomers"}
        >
          <QuestionList items={NEWCOMER_QUESTIONS} />
        </div>

        <a href="https://findhaven.gorgias.help/en-US" className="hn-faq-all">
          {t("See all questions")}
        </a>
      </div>
    </section>
  )
}
