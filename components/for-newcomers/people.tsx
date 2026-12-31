"use client"

import { useState } from "react"
import { ChevronDown, Pause, Play, Video } from "lucide-react"
import { useTranslation } from "@/lib/i18n"
import Image from "next/image"
import { IMG, SIGNUP_URL, TEACHERS, VOLUNTEERS } from "./data"
import { container, h2, lede, sectionPad } from "./styles"
import { fill } from "./text"

export function Teachers() {
  const { t, link } = useTranslation()

  return (
    <section id="teachers" aria-labelledby="teachers-title" className={`bg-nc-cream ${sectionPad}`}>
      <div className={container}>
        <div className="flex flex-col gap-5 nc:flex-row nc:items-end nc:justify-between nc:gap-10">
          <div className="max-w-[860px]">
            <h2 id="teachers-title" className={h2}>
              {t("Meet our teachers")}
            </h2>
            <p className={`${lede} mb-0 mt-4`}>
              {t(
                "Our classes are taught by over 40 professional ESL teachers across Canada. Many are newcomers themselves, so beginners can learn from a teacher who speaks their language.",
              )}
            </p>
          </div>
          <a
            href={link("/meet-the-team")}
            className="shrink-0 self-start font-sans text-base font-bold text-nc-ink underline underline-offset-4 hover:text-nc-blue-hover nc:self-auto"
          >
            {t("Meet the whole team")}
          </a>
        </div>

        <ul
          aria-label={t("Some of our teachers")}
          tabIndex={0}
          className="nc-scroll -mx-6 mt-8 flex list-none snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 nc:mx-0 nc:grid nc:grid-cols-7 nc:overflow-visible nc:px-0"
        >
          {TEACHERS.map((teacher) => (
            <li key={teacher.photo} className="shrink-0 basis-[40%] snap-start nc:basis-auto">
              <Image
                src={`${IMG}/${teacher.photo}`}
                alt={t(teacher.name)}
                width={200}
                height={200}
                sizes="(min-width: 1200px) 152px, (min-width: 760px) 13vw, 40vw"
                className="block aspect-square w-full rounded-[20px] object-cover"
              />
              <p className="mb-0 mt-3 font-sans text-base font-bold text-nc-ink">{t(teacher.name)}</p>
              <p className="m-0 mt-0.5 font-body text-sm text-nc-ink-3">{t(teacher.city)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const STEPS = [
  { title: "Create your profile", text: "Tell us about you and your interests. It takes 5 minutes." },
  { title: "Choose who you talk to", text: "Look at volunteer profiles and say hello to anyone you like." },
  { title: "Meet on a video call", text: "Pick a time in the chat and talk for about 30 minutes." },
]

function StepNumber({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white font-sans text-base font-extrabold text-nc-blue nc:size-10"
    >
      {n}
    </span>
  )
}

function VolunteerRow({ volunteer, decorative }: { volunteer: (typeof VOLUNTEERS)[number]; decorative?: boolean }) {
  const { t } = useTranslation()
  return (
    <li className="flex items-center gap-4 border-b border-[#EEEBF3] py-3.5">
      <Image
        src={`${IMG}/${volunteer.photo}`}
        alt={decorative ? "" : t(volunteer.alt)}
        width={60}
        height={60}
        className="size-[60px] shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="m-0 font-sans text-[17px] font-bold text-nc-ink">{t(volunteer.name)}</p>
        <p className="m-0 mt-0.5 font-body text-[15px] text-nc-ink-3">{t(volunteer.city)}</p>
      </div>
      <span className="shrink-0 rounded-full bg-nc-peach px-3 py-1 font-body text-[13px] font-bold text-nc-ink">
        {t("Volunteer")}
      </span>
    </li>
  )
}

function VolunteersCard() {
  const { t } = useTranslation()
  const [paused, setPaused] = useState(false)

  return (
    <div className="flex min-w-0 flex-col rounded-[28px] bg-white p-6 text-nc-ink nc:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="m-0 font-sans text-xl font-extrabold leading-tight">{t("Volunteers you could meet")}</h3>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? t("Play the scrolling volunteer profiles") : t("Pause the scrolling volunteer profiles")}
          aria-controls="nc-volunteer-list"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-nc-lilac-border text-nc-ink hover:border-nc-ink"
        >
          {paused ? <Play size={16} fill="currentColor" aria-hidden="true" /> : <Pause size={16} fill="currentColor" aria-hidden="true" />}
        </button>
      </div>
      <div
        id="nc-volunteer-list"
        role="region"
        aria-label={t("Volunteers you could meet")}
        tabIndex={0}
        className="nc-vol mt-4 max-h-[440px] overflow-hidden"
        data-paused={paused}
      >
        <div className="nc-vol-track">
          <ul className="m-0 list-none p-0">
            {VOLUNTEERS.map((v) => (
              <VolunteerRow key={v.photo} volunteer={v} />
            ))}
          </ul>
          <ul className="m-0 list-none p-0" aria-hidden="true">
            {VOLUNTEERS.map((v) => (
              <VolunteerRow key={v.photo} volunteer={v} decorative />
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 border-t border-[#EEEBF3] pt-5">
        <div aria-hidden="true" className="flex shrink-0">
          {VOLUNTEERS.slice(6, 7)
            .concat(VOLUNTEERS.slice(1, 4))
            .map((v, i) => (
              <Image
                key={v.photo}
                src={`${IMG}/${v.photo}`}
                alt=""
                width={36}
                height={36}
                className={`size-9 rounded-full border-2 border-white object-cover ${i > 0 ? "-ml-2.5" : ""}`}
              />
            ))}
        </div>
        <p className="m-0 font-body text-base leading-normal text-nc-ink-2">
          {fill(
            t("{supporters} are available to help you practise English and French."),
            "{supporters}",
            <strong className="font-bold text-nc-blue">{t("1,200+ supporters")}</strong>,
          )}
        </p>
      </div>
    </div>
  )
}

export function Conversations() {
  const { t } = useTranslation()

  return (
    <section
      id="connect"
      aria-labelledby="connect-title"
      className="bg-nc-blue py-12 text-white nc:py-[clamp(48px,4.4vw,60px)]"
    >
      <div className={`${container} grid gap-10 nc:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] nc:items-center nc:gap-16`}>
        <div className="min-w-0">
          <p className="m-0 inline-flex items-center gap-2 rounded-full bg-white px-[18px] py-[9px] font-sans text-[17px] font-bold leading-[1.3] text-nc-blue">
            <Video size={18} strokeWidth={2} aria-hidden="true" />
            {t("Conversations")}
          </p>
          <h2 id="connect-title" className={`${h2} mt-4 text-white`}>
            {t("Build your confidence in English and French")}
          </h2>
          <p className="mb-0 mt-4 font-body text-base leading-[1.55] text-white nc:text-lg">
            {t("Speak with Canadian volunteers who want to help you practise your English or French. It’s also a great way to learn more about Canada.")}
          </p>
          <h3 className="mb-0 mt-7 font-sans text-sm font-bold uppercase tracking-[0.12em] text-white">{t("How it works")}</h3>

          <ol className="m-0 mt-3 hidden list-none flex-col gap-2 p-0 nc:flex">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex items-center gap-4 rounded-2xl bg-white/12 px-4 py-3.5">
                <StepNumber n={i + 1} />
                <div className="min-w-0">
                  <p className="m-0 font-sans text-[19px] font-bold leading-snug text-white">{t(step.title)}</p>
                  <p className="m-0 mt-0.5 font-body text-[15px] leading-normal text-white">{t(step.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          <ol className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0 nc:hidden">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <details className="rounded-2xl bg-white/12">
                  <summary className="flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-3">
                    <StepNumber n={i + 1} />
                    <span className="min-w-0 flex-1 font-sans text-[17px] font-bold leading-snug text-white">{t(step.title)}</span>
                    <ChevronDown size={20} aria-hidden="true" className="nc-chev shrink-0" />
                  </summary>
                  <p className="m-0 px-4 pb-4 pl-[66px] font-body text-[15px] leading-normal text-white">{t(step.text)}</p>
                </details>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col nc:flex-row">
            <a
              href={SIGNUP_URL}
              data-cta="connect"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-white px-7 py-3 text-center font-sans text-[17px] font-bold text-nc-ink no-underline hover:bg-nc-lilac hover:text-nc-ink"
            >
              {t("Start free conversations")}
            </a>
          </div>
        </div>
        <VolunteersCard />
      </div>
    </section>
  )
}
