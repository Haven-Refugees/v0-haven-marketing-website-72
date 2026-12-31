"use client"

import { useRef, useState, type ReactNode } from "react"
import {
  BookHeart,
  BookOpen,
  Briefcase,
  CarTaxiFront,
  ChevronLeft,
  ChevronRight,
  Laugh,
  MessageCircle,
  Phone,
  Star,
  Stethoscope,
  TrendingUp,
} from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import Image from "next/image"
import { CLASSES_URL, IMG, STORIES, type StoryIcon } from "./data"
import { btnPrimary, container, h2, roundBtn, sectionPad } from "./styles"

const STORY_ICONS: Record<StoryIcon, typeof Briefcase> = {
  briefcase: Briefcase,
  stethoscope: Stethoscope,
  car: CarTaxiFront,
  phone: Phone,
  message: MessageCircle,
  laugh: Laugh,
  star: Star,
}

function SmallGroupIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B4361C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="2.6" />
      <path d="M1.8 21c0-2.6 1.8-4.2 4.2-4.2s4.2 1.6 4.2 4.2" />
      <circle cx="18" cy="12" r="2.6" />
      <path d="M13.8 21c0-2.6 1.8-4.2 4.2-4.2s4.2 1.6 4.2 4.2" />
      <rect x="9" y="2" width="6" height="4.5" rx="1" />
      <path d="M12 6.5V9M8 9h8" />
    </svg>
  )
}

function Highlight({ tone, icon, title, text }: { tone: string; icon: ReactNode; title: string; text: string }) {
  return (
    <li className={`flex items-start gap-4 rounded-[22px] p-5 nc:gap-[18px] nc:p-[22px] ${tone}`}>
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-sans text-lg font-extrabold leading-[1.2] text-nc-ink nc:text-xl">{title}</span>
        <span className="mt-2 block font-body text-[15px] leading-normal text-nc-ink-2 nc:text-base">{text}</span>
      </span>
    </li>
  )
}

function StoryCarousel() {
  const { t } = useTranslation()
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const total = STORIES.length

  const go = (index: number) => {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(total - 1, index))
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" })
    setActive(next)
  }

  const onScroll = () => {
    const el = track.current
    if (!el || !el.clientWidth) return
    setActive(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <div
      role="region"
      aria-roledescription={t("carousel")}
      aria-label={t("Student stories")}
      className="min-w-0 flex-[1_1_100%] nc:flex-[0_1_520px]"
    >
      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        className="nc-scroll flex snap-x snap-mandatory overflow-x-auto rounded-[28px] border border-nc-line bg-white shadow-[0_12px_28px_rgba(75,31,168,0.10)]"
      >
        {STORIES.map((story, index) => {
          const Icon = STORY_ICONS[story.icon]
          return (
            <article
              key={story.photo + story.name}
              aria-roledescription={t("slide")}
              aria-label={`${index + 1} ${t("of")} ${total}`}
              className="flex w-full shrink-0 snap-start flex-col px-5 py-8 nc:px-9 nc:py-14"
            >
              <div className="flex items-center gap-4 nc:gap-5">
                <Image
                  src={`${IMG}/${story.photo}`}
                  alt={t(story.alt)}
                  width={160}
                  height={160}
                  sizes="(min-width: 760px) 160px, 104px"
                  className="size-[104px] shrink-0 rounded-[20px] object-cover nc:size-40"
                />
                <div className="min-w-0">
                  {index === 0 && (
                    <h3 className="m-0 mb-1 font-sans text-lg font-extrabold text-nc-ink nc:text-xl">{t("Student stories")}</h3>
                  )}
                  <p className="m-0 font-sans text-lg font-semibold text-nc-ink-2">{t(story.name)}</p>
                  {story.city && <p className="m-0 mt-0.5 font-body text-[15px] text-nc-ink-3 nc:text-sm">{t(story.city)}</p>}
                </div>
              </div>
              <p className="mb-0 mt-4 flex items-start gap-2 self-start rounded-xl bg-nc-lilac-2 px-3 py-2 font-body text-sm font-bold leading-snug text-nc-purple-deep">
                <Icon size={16} strokeWidth={2.2} aria-hidden="true" className="mt-0.5 shrink-0" />
                <span>{t(story.outcome)}</span>
              </p>
              <blockquote className="m-0 mt-6 font-sans text-lg font-medium leading-[1.45] text-nc-ink nc:text-[22px]">
                {t(story.quote)}
              </blockquote>
            </article>
          )
        })}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1">
        <button type="button" className={roundBtn} aria-label={t("Previous story")} onClick={() => go(active - 1)} disabled={active === 0}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="hidden items-center nc:flex">
          {STORIES.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`${t("Show story")} ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => go(index)}
              className="flex h-11 w-8 items-center justify-center"
            >
              <span className={`block h-2.5 rounded-full transition-all ${active === index ? "w-7 bg-nc-blue" : "w-2.5 bg-[#CFCBD8]"}`} />
            </button>
          ))}
        </div>
        <p className="m-0 min-w-20 text-center font-sans text-lg font-bold text-nc-ink nc:hidden" aria-live="polite">
          {active + 1} {t("of")} {total}
        </p>
        <button
          type="button"
          className={roundBtn}
          aria-label={t("Next story")}
          onClick={() => go(active + 1)}
          disabled={active === total - 1}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function LanguageProgram() {
  const { t } = useTranslation()

  return (
    <section id="program" aria-labelledby="program-title" className={`relative bg-white ${sectionPad}`}>
      {/* Old links to the Haven Language Program pointed at #hlp; keep them landing here. */}
      <span id="hlp" className="absolute top-0" aria-hidden="true" />
      <div className={`${container} flex flex-wrap items-center gap-x-14 gap-y-10`}>
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="mb-[18px] mt-0 inline-flex items-center gap-2 rounded-full bg-nc-purple-deep px-[18px] py-[9px] font-sans text-[17px] font-bold leading-[1.3] text-white">
            <BookOpen size={18} strokeWidth={2} aria-hidden="true" />
            {t("Classes")}
          </p>
          <h2 id="program-title" className={h2}>
            {t("Give us 20 weeks. We’ll change your English.")}
          </h2>
          <ul className="m-0 mt-7 flex list-none flex-col gap-3 p-0">
            <Highlight
              tone="bg-nc-peach"
              icon={<SmallGroupIcon />}
              title={t("Forget classrooms of 20 people")}
              text={t("You’ll have a private class with a teacher, plus a small-group class with only three other students, all at exactly your level.")}
            />
            <Highlight
              tone="bg-nc-blue-soft"
              icon={<TrendingUp size={20} strokeWidth={2} className="text-nc-blue" />}
              title={t("We’ll help you get to CLB 8")}
              text={t("Start anywhere from CLB 1. We’ll assess your English to find the right level for you.")}
            />
            <Highlight
              tone="bg-nc-mint"
              icon={<BookHeart size={20} strokeWidth={2} className="text-[#1F7A4D]" />}
              title={t("We believe in personalized learning")}
              text={t("Get homework chosen just for you, and practise every week with a Canadian volunteer.")}
            />
          </ul>
          <div className="mt-7 flex flex-col nc:flex-row">
            <a href={CLASSES_URL} className={btnPrimary} data-cta="program">
              {t("Apply for classes")}
            </a>
          </div>
        </div>
        <StoryCarousel />
      </div>
    </section>
  )
}
