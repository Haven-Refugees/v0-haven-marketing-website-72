"use client"

import { useRef, useState, type ReactNode } from "react"
import { BookOpen, Clock, Globe, TrendingUp, Users, Video } from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import { CLASSES_URL, SIGNUP_URL } from "./data"
import { ClassesIllustration, ConversationIllustration, HomeworkIllustration } from "./illustrations"
import { btnPrimarySm, container, h2, lede, sectionPad } from "./styles"

const englishPill = "rounded-full bg-nc-blue-soft px-[11px] py-1 font-bold text-nc-blue-hover"
const frenchPill = "rounded-full bg-nc-lilac-2 px-[11px] py-1 font-bold text-nc-purple-deep"

export function BestWay() {
  const { t } = useTranslation()
  const cards: { icon: ReactNode; tile: string; title: string; text: string; french?: boolean }[] = [
    {
      icon: <ClassesIllustration className="size-10 nc:size-[52px]" />,
      tile: "bg-nc-blue-soft",
      title: t("Classes with teachers"),
      text: t("Individual and small-group online classes with professional teachers."),
    },
    {
      icon: <ConversationIllustration className="size-10 nc:size-[52px]" />,
      tile: "bg-nc-peach",
      title: t("Conversation practice"),
      text: t("Video calls with Canadian volunteers to practise real English or French."),
      french: true,
    },
    {
      icon: <HomeworkIllustration className="size-10 nc:size-[52px]" />,
      tile: "bg-nc-lilac-2",
      title: t("Personalized homework"),
      text: t("Exercises from your teacher to keep improving between classes."),
    },
  ]

  return (
    <section id="how" aria-labelledby="how-title" className={`bg-white ${sectionPad}`}>
      <div className={container}>
        <div className="mx-auto max-w-[820px] text-center">
          <h2 id="how-title" className={`${h2} nc:text-[clamp(30px,3.6vw,52px)] nc:leading-[1.1]`}>
            {t("The best way to improve your language in Canada.")}
          </h2>
          <p className={`${lede} mx-auto mt-[18px] max-w-[34em]`}>
            {t("Learn faster by combining classes, conversations, and homework. Available online and on any schedule.")}
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 nc:mt-[clamp(32px,4vw,52px)] nc:grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] nc:gap-[clamp(12px,1.6vw,24px)]">
          {cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-row gap-4 rounded-[28px] bg-nc-cream p-5 nc:flex-col nc:gap-[22px] nc:p-[clamp(24px,2.8vw,36px)]"
            >
              <div
                aria-hidden="true"
                className={`flex size-16 shrink-0 items-center justify-center rounded-[20px] nc:size-[84px] nc:rounded-3xl ${card.tile}`}
              >
                {card.icon}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="m-0 font-sans text-lg font-extrabold leading-[1.2] tracking-[-0.02em] text-nc-ink nc:text-[clamp(19px,1.65vw,21px)]">
                  {card.title}
                </h3>
                <p className="mb-0 mt-2.5 font-body text-[15px] leading-[1.55] text-nc-ink-2 nc:text-[17px]">{card.text}</p>
                <p className="mb-0 mt-auto flex flex-wrap items-center gap-1.5 pt-4 font-body text-sm font-semibold leading-[1.4] text-nc-ink-2">
                  <span>{t("Currently available in")}</span>
                  <strong className={englishPill}>{t("English")}</strong>
                  {card.french && <strong className={frenchPill}>{t("French")}</strong>}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-6 max-w-[540px] rounded-3xl bg-[#F0E7FD] px-6 py-5 text-center nc:mt-[clamp(24px,2.6vw,32px)]">
          <p className="m-0 font-sans text-lg font-extrabold leading-[1.3] text-nc-purple-deep text-balance nc:text-xl">
            {t("Coming soon: classes and homework in French")}
          </p>
          <p className="mb-0 mt-1.5 font-body text-base leading-normal text-nc-ink-2 text-balance">
            {t("We’re fundraising now to make them possible.")}
          </p>
        </div>
      </div>
    </section>
  )
}

function Feature({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5 shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span>{children}</span>
    </li>
  )
}

export function ChooseHowToLearn() {
  const { t } = useTranslation()
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    if (!card) return
    setActive(Math.round(el.scrollLeft / (card.offsetWidth + 16)) > 0 ? 1 : 0)
  }

  const show = (index: number) => {
    const el = track.current
    const card = el?.children[index] as HTMLElement | undefined
    if (!el || !card) return
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" })
    setActive(index)
  }

  const iconProps = { size: 18, strokeWidth: 1.8 }
  const card = "flex shrink-0 basis-[88%] snap-start flex-col rounded-[28px] border-2 p-6 text-nc-ink nc:basis-auto nc:p-[clamp(28px,3.4vw,44px)]"

  return (
    <section id="choose" aria-labelledby="choose-title" className={`bg-nc-cream ${sectionPad}`}>
      <div className={container}>
        <div className="mx-auto max-w-[720px] text-center">
          <h2 id="choose-title" className={h2}>
            {t("Choose how you want to learn")}
          </h2>
          <p className={`${lede} mt-4 text-balance`}>{t("Not sure? Start with free conversations and add classes later.")}</p>
        </div>

        <div
          ref={track}
          onScroll={onScroll}
          className="nc-scroll -mx-6 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 nc:mx-0 nc:mt-[clamp(32px,4vw,48px)] nc:grid nc:grid-cols-2 nc:gap-6 nc:overflow-visible nc:px-0 nc:pb-0"
        >
          <article
            id="choose-classes"
            className={`${card} border-[#D9C2FF] bg-nc-lilac-2 shadow-[0_12px_28px_rgba(75,31,168,0.10)]`}
          >
            <h3 className="m-0 font-sans text-[26px] font-extrabold leading-[1.15] nc:text-[clamp(26px,2.4vw,32px)]">
              {t("Classes + conversations")}
            </h3>
            <p className="mb-0 mt-2.5 font-sans text-xl font-extrabold">{t("From $2.50 to $7.50 per class")}</p>
            <p className="mb-0 mt-3.5 font-body text-base leading-[1.55] nc:text-[17px]">
              <strong className="font-bold">{t("Best for:")}</strong>{" "}
              {t("learners who want a big improvement and can commit about 6 hours a week. English-only for now.")}
            </p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 font-body text-base font-medium leading-[1.45]">
              <Feature icon={<BookOpen {...iconProps} />}>{t("Includes classes, conversations, and homework")}</Feature>
              <Feature icon={<Clock {...iconProps} />}>
                {t("Online from anywhere in Canada: daytime, evening, and weekend classes")}
              </Feature>
              <Feature icon={<TrendingUp {...iconProps} />}>{t("20 weeks, enough to go up one English level")}</Feature>
            </ul>
            <div className="mt-auto flex flex-col gap-x-6 gap-y-3 pt-7 nc:flex-row nc:flex-wrap nc:items-center">
              <a href={CLASSES_URL} className={btnPrimarySm} data-cta="choose-classes">
                {t("Apply for classes")}
              </a>
              <a href="#program" aria-label={t("Learn more about classes")} className="self-start font-body text-base font-bold text-nc-ink underline underline-offset-4 hover:text-nc-blue-hover nc:self-auto">
                {t("Learn more")}
              </a>
            </div>
          </article>

          <article id="choose-conversations" className={`${card} border-nc-lilac-border bg-white`}>
            <h3 className="m-0 font-sans text-[26px] font-extrabold leading-[1.15] nc:text-[clamp(26px,2.4vw,32px)]">
              {t("Just conversations")}
            </h3>
            <p className="mb-0 mt-2.5 font-sans text-xl font-extrabold text-nc-purple-deep">{t("Free")}</p>
            <p className="mb-0 mt-3.5 font-body text-base leading-[1.55] text-nc-ink-2 nc:text-[17px]">
              <strong className="font-bold text-nc-ink">{t("Best for:")}</strong>{" "}
              {t("improving your speaking and listening without needing a weekly commitment.")}
            </p>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0 font-body text-base font-medium leading-[1.45]">
              <Feature icon={<Video {...iconProps} className="text-nc-purple-deep" />}>
                {t("30-minute video calls with a Canadian volunteer")}
              </Feature>
              <Feature icon={<Globe {...iconProps} className="text-nc-purple-deep" />}>{t("Available in English or French")}</Feature>
              <Feature icon={<Users {...iconProps} className="text-nc-purple-deep" />}>{t("You choose who you talk to")}</Feature>
            </ul>
            <div className="mt-auto flex flex-col gap-x-6 gap-y-3 pt-7 nc:flex-row nc:flex-wrap nc:items-center">
              <a href={SIGNUP_URL} className={btnPrimarySm} data-cta="choose-conversations">
                {t("Start free conversations")}
              </a>
              <a href="#connect" aria-label={t("Learn more about conversations")} className="self-start font-body text-base font-bold text-nc-ink underline underline-offset-4 hover:text-nc-blue-hover nc:self-auto">
                {t("Learn more")}
              </a>
            </div>
          </article>
        </div>

        <div role="group" aria-label={t("Choose a card to show")} className="mt-2 flex justify-center gap-1 nc:hidden">
          {[t("Show Haven Language Program"), t("Show Just conversations")].map((label, index) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-pressed={active === index}
              aria-controls={index === 0 ? "choose-classes" : "choose-conversations"}
              onClick={() => show(index)}
              className="flex h-11 w-8 items-center justify-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${active === index ? "w-7 bg-nc-blue" : "w-2.5 bg-[#CFCBD8]"}`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
