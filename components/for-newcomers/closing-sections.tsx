"use client"

import { useRef } from "react"
import { Check, ChevronDown, ChevronLeft, ChevronRight, Mic, PhoneOff, Plus, Video } from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import Image from "next/image"
import { ELIGIBILITY_INCLUDES, ELIGIBILITY_RULES, FAQS, HELP_CENTRE_URL, IMG, SIGNUP_URL, TOPICS } from "./data"
import { TOPIC_ICONS } from "./illustrations"
import { btnOutline, btnPrimary, btnPrimarySm, container, h2, lede, roundBtn, sectionPad } from "./styles"
import { fill, Lines } from "./text"

export function Topics() {
  const { t } = useTranslation()
  const row = useRef<HTMLUListElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const el = row.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" })
  }

  return (
    <section id="moments" aria-labelledby="moments-title" className="bg-nc-lilac py-12 nc:py-[clamp(48px,7vw,88px)]">
      <div className={container}>
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-[900px]">
            <h2 id="moments-title" className={`${h2} nc:text-[clamp(30px,3.6vw,52px)]`}>
              {t("Talk about what matters to you")}
            </h2>
            <p className={`${lede} mb-0 mt-4`}>
              {t("Everyday topics newcomers practise in free video calls with Canadian volunteers. No lessons and no homework.")}
            </p>
          </div>
          <div className="hidden shrink-0 gap-2 nc:flex">
            <button type="button" className={`${roundBtn} size-12`} aria-label={t("Previous conversation topics")} onClick={() => scrollByCard(-1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-full bg-nc-blue text-white hover:bg-nc-blue-hover"
              aria-label={t("More conversation topics")}
              onClick={() => scrollByCard(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-[28px] border border-[#F6DCD3] bg-[linear-gradient(135deg,#FFFFFF_0%,#FFF4EF_100%)] p-5 shadow-[0_12px_28px_rgba(75,31,168,0.08)] nc:mt-10 nc:rounded-[36px] nc:p-10 nc:pr-0">
          <ul
            ref={row}
            tabIndex={0}
            aria-label={t("Conversation topics")}
            className="nc-scroll m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-0 pb-2 pt-1"
          >
            {TOPICS.map((topic) => {
              const Icon = TOPIC_ICONS[topic.title]
              return (
                <li
                  key={topic.title}
                  className="flex shrink-0 basis-[88%] snap-start flex-col rounded-3xl border border-nc-line border-t-[5px] border-t-nc-coral bg-white p-5 nc:basis-[300px] nc:rounded-[22px] nc:p-4"
                >
                  {Icon && <Icon className="size-11 nc:size-10" />}
                  <h3 className="mb-0 mt-4 font-sans text-xl font-bold leading-[1.25] text-nc-ink nc:mt-3 nc:text-lg">{t(topic.title)}</h3>
                  <div className="mt-3 flex flex-col gap-2.5">
                    {topic.bubbles.map(([speaker, text]) => {
                      const you = speaker === "you"
                      return (
                        <p
                          key={text}
                          className={`m-0 max-w-[92%] rounded-[14px] px-3 py-2 font-body text-[15px] font-medium leading-[1.4] nc:text-sm ${
                            you
                              ? "self-start rounded-tl-[4px] bg-nc-blue-soft text-nc-blue-hover"
                              : "self-end rounded-tr-[4px] bg-nc-peach-2 text-nc-peach-text"
                          }`}
                        >
                          <span className={`block text-xs font-extrabold uppercase tracking-[0.06em] ${you ? "text-nc-blue-label" : "text-nc-peach-label"}`}>
                            {you ? t("You") : t("Volunteer")}
                          </span>
                          <Lines text={t(text)} />
                        </p>
                      )
                    })}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Includes() {
  const { t } = useTranslation()
  return (
    <ul className="m-0 mt-4 flex list-disc flex-col gap-3 pl-5 font-body text-base leading-normal text-nc-ink-2">
      {ELIGIBILITY_INCLUDES.map((item) => (
        <li key={item}>{t(item)}</li>
      ))}
    </ul>
  )
}

function NotSure() {
  const { t } = useTranslation()
  return (
    <div className="mt-6 rounded-[20px] bg-[#F3EEFE] p-5 nc:p-6">
      <p className="m-0 font-body text-base leading-normal text-nc-ink-2">
        <strong className="mr-1.5 block font-sans text-xl font-bold text-nc-ink nc:inline nc:text-lg">{t("Not sure?")}</strong>
        {t("Sign up and we’ll tell you.")}
      </p>
      <div className="mt-4 flex flex-col nc:flex-row">
        <a href={SIGNUP_URL} className={btnPrimarySm} data-cta="eligible">
          {t("Sign up now")}
        </a>
      </div>
    </div>
  )
}

export function Eligibility() {
  const { t } = useTranslation()

  return (
    <section id="eligible" aria-labelledby="elig-title" className={`bg-nc-cream ${sectionPad}`}>
      <div className={`${container} grid gap-10 nc:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] nc:gap-16`}>
        <div className="min-w-0">
          <p className="m-0 font-sans text-sm font-bold uppercase tracking-[0.1em] text-nc-blue">{t("Who can join")}</p>
          <h2 id="elig-title" className={`${h2} mt-2`}>
            {t("Are you eligible?")}
          </h2>
          <p className="mb-0 mt-4 font-body text-base leading-normal text-nc-ink-2 nc:text-[17px]">
            {t("You can join Haven if all three are true:")}
          </p>
          <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
            {ELIGIBILITY_RULES.map((rule) => (
              <li key={rule} className="flex items-center gap-4 rounded-[20px] bg-white px-5 py-5">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-nc-purple text-nc-ink">
                  <Check size={20} strokeWidth={2.4} />
                </span>
                <span className="font-sans text-[17px] font-bold leading-snug text-nc-ink nc:text-lg">{t(rule)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-[28px] bg-white p-6 nc:p-10">
          <div className="hidden nc:block">
            <h3 className="m-0 font-sans text-[22px] font-extrabold text-nc-ink">{t("This includes")}</h3>
            <Includes />
          </div>
          <details className="nc:hidden">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl">
              <h3 className="m-0 font-sans text-xl font-extrabold text-nc-ink">{t("Who this includes")}</h3>
              <ChevronDown size={22} aria-hidden="true" className="nc-chev shrink-0 text-nc-ink" />
            </summary>
            <Includes />
          </details>
          <NotSure />
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const { t } = useTranslation()

  return (
    <section id="faq" aria-labelledby="faq-title" className={`bg-white ${sectionPad}`}>
      <div className="mx-auto grid w-full max-w-[1080px] gap-8 px-6 nc:grid-cols-[minmax(0,1fr)_minmax(0,1.07fr)] nc:gap-[clamp(32px,6vw,88px)]">
        <div>
          <h2 id="faq-title" className={h2}>
            {t("Common questions")}
          </h2>
          <p className="mb-0 mt-4 font-body text-base leading-normal text-nc-ink-2">
            {fill(
              t("Anything else? Email {email}."),
              "{email}",
              <a href="mailto:info@findhaven.org" className="text-nc-blue underline underline-offset-2 hover:text-nc-blue-hover">
                info@findhaven.org
              </a>,
            )}
          </p>
          <a href={HELP_CENTRE_URL} className={`${btnOutline} mt-7`}>
            {t("See all questions")}
          </a>
        </div>
        <div className="flex flex-col gap-2.5">
          {FAQS.map((faq) => (
            <details key={faq.q} className="rounded-2xl bg-nc-warm-grey">
              <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-3">
                <span className="font-sans text-base font-bold leading-snug text-nc-ink nc:text-[17px]">{t(faq.q)}</span>
                <Plus size={20} strokeWidth={2} aria-hidden="true" className="nc-plus shrink-0 text-nc-blue" />
              </summary>
              <p className="m-0 px-5 pb-5 font-body text-base leading-relaxed text-nc-ink-2">{t(faq.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Phone({ main, pip, tilt }: { main: string; pip: string; tilt: string }) {
  return (
    <div
      aria-hidden="true"
      className={`hidden w-[clamp(180px,17vw,240px)] shrink-0 rounded-[22px] bg-nc-ink p-2 shadow-[0_22px_48px_rgba(8,16,70,0.35)] lg:block ${tilt}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
        <Image src={`${IMG}/${main}`} alt="" fill sizes="240px" className="object-cover" />
        <Image
          src={`${IMG}/${pip}`}
          alt=""
          width={72}
          height={72}
          sizes="72px"
          className="absolute right-2 top-2 aspect-square w-[30%] rounded-xl border-2 border-white object-cover"
        />
      </div>
      <div className="flex justify-center gap-2 py-2.5">
        <span className="flex size-[30px] items-center justify-center rounded-full bg-white/15 text-white">
          <Mic size={14} />
        </span>
        <span className="flex size-[30px] items-center justify-center rounded-full bg-white/15 text-white">
          <Video size={14} />
        </span>
        <span className="flex size-[30px] items-center justify-center rounded-full bg-[#E5484D] text-white">
          <PhoneOff size={14} />
        </span>
      </div>
    </div>
  )
}

export function ClosingBanner() {
  const { t } = useTranslation()

  return (
    <section aria-labelledby="close-title" className="overflow-hidden bg-nc-blue px-6 py-12 nc:py-[clamp(48px,6vw,80px)]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-[clamp(24px,4vw,56px)]">
        <Phone main="student-ibrahim.webp" pip="volunteer-barb-portrait.jpg" tilt="-rotate-3 -mt-8" />
        <div className="w-full max-w-[580px] rounded-[28px] bg-nc-cream-card px-6 py-10 text-center nc:px-12 nc:py-14">
          <div aria-hidden="true" className="flex justify-center">
            {["closing-avatar-1.jpg", "closing-avatar-2.jpg", "closing-avatar-3.jpg"].map((src, i) => (
              <Image
                key={src}
                src={`${IMG}/${src}`}
                alt=""
                width={52}
                height={52}
                className={`size-[52px] rounded-full border-2 border-nc-cream-card object-cover ${i > 0 ? "-ml-2" : ""}`}
              />
            ))}
          </div>
          <h2 id="close-title" className={`${h2} mt-5 nc:text-[clamp(30px,3vw,44px)]`}>
            {t("Join thousands of newcomers already on Haven.")}
          </h2>
          <p className="mb-0 mt-4 font-body text-lg leading-normal text-nc-ink-2 text-balance">
            {t("Sign-up takes under 10 minutes. It’s free to join.")}
          </p>
          <div className="mt-7 flex flex-col nc:flex-row nc:justify-center">
            <a href={SIGNUP_URL} className={btnPrimary} data-cta="closing">
              {t("Sign up today")}
            </a>
          </div>
        </div>
        <Phone main="student-vlada.webp" pip="teacher-larysa-sokolovska.jpg" tilt="rotate-3 mt-10" />
      </div>
    </section>
  )
}
