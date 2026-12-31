"use client"

import { useTranslation } from "@/lib/i18n"
import Image from "next/image"
import { IMG, SIGNUP_URL } from "./data"
import { btnPrimary, container } from "./styles"
import { emphasize } from "./text"

function CallCard() {
  const { t } = useTranslation()
  const tiles = [
    { src: "hero-ken-volunteer.jpg", label: t("Ken · volunteer"), pos: "50% 35%", tile: "bg-[#EFE9DF]", pill: "bg-nc-peach text-nc-ink" },
    { src: "olesia-newcomer.webp", label: t("Olesia · newcomer"), pos: "50% 30%", tile: "bg-[#E4DAF7]", pill: "bg-nc-lilac-2 text-nc-purple-deep" },
  ]

  return (
    <div
      role="img"
      aria-label={t("A Haven video call between Ken, a volunteer, and Olesia, a newcomer")}
      className="ml-auto max-w-[600px] rounded-[28px] bg-white p-4 shadow-[0_30px_70px_rgba(75,31,168,0.12)] nc:rounded-[36px] nc:p-6"
    >
      <div className="flex items-center justify-between gap-3 px-1.5 pt-0.5">
        <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#ECEAF2]">
          <div className="h-full w-[43%] rounded-full bg-[#F28B73]" />
        </div>
        <span className="shrink-0 whitespace-nowrap font-sans text-[17px] text-nc-ink-3">
          <b className="font-extrabold text-nc-ink">12:48</b> / 30:00
        </span>
      </div>
      <div className="mt-[18px] grid grid-cols-2 gap-3">
        {tiles.map((tile) => (
          <div key={tile.src} className={`relative aspect-[4/5] overflow-hidden rounded-3xl ${tile.tile}`}>
            <Image
              src={`${IMG}/${tile.src}`}
              alt=""
              fill
              preload
              sizes="(min-width: 1200px) 270px, (min-width: 760px) 24vw, 44vw"
              className="block object-cover"
              style={{ objectPosition: tile.pos }}
            />
            <span
              className={`absolute bottom-2 left-2 max-w-[calc(100%-16px)] rounded-full px-3 py-1.5 font-body text-[13px] font-bold leading-tight nc:bottom-3 nc:left-3 nc:px-3.5 nc:text-[15px] ${tile.pill}`}
            >
              {tile.label}
            </span>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-3 flex flex-col gap-2.5 nc:mt-[18px]">
        <div className="nc-chat-cell self-start">
          <div className="nc-typing nc-typing-a">
            <span />
            <span />
            <span />
          </div>
          <p className="nc-msg-a m-0 rounded-[18px_18px_18px_6px] bg-nc-peach-3 px-3.5 py-2.5 font-body text-[15px] leading-[1.4] text-nc-ink text-balance nc:px-4 nc:py-3 nc:text-base nc:leading-[1.45]">
            {t("Want to practise for your job interview today?")}
          </p>
        </div>
        <div className="nc-chat-cell self-end">
          <div className="nc-typing nc-typing-b">
            <span />
            <span />
            <span />
          </div>
          <p className="nc-msg-b m-0 rounded-[18px_18px_6px_18px] bg-nc-lilac-2 px-3.5 py-2.5 font-body text-[15px] leading-[1.4] text-nc-ink text-balance nc:px-4 nc:py-3 nc:text-base nc:leading-[1.45]">
            {t("Yes, please! Can we start with “Tell me about yourself”?")}
          </p>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { t } = useTranslation()

  return (
    <section
      aria-labelledby="hero-title"
      className="bg-nc-lilac pb-10 pt-6 nc:pb-[clamp(44px,6vw,96px)] nc:pt-[clamp(36px,5.5vw,80px)]"
    >
      <div className={`${container} flex flex-wrap items-center gap-x-16 gap-y-10`}>
        <div className="relative min-w-0 flex-[1_1_520px]">
          <h1
            id="hero-title"
            className="m-0 font-sans text-[31px] font-extrabold leading-[1.12] tracking-[-0.025em] text-nc-ink text-balance nc:text-[clamp(34px,3.7vw,54px)] nc:leading-[1.1]"
          >
            {emphasize(
              t("Build your life in Canada with better *English or French*"),
              (words) => (
                <span className="underline decoration-nc-purple decoration-[0.14em] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
                  {words}
                </span>
              ),
            )}
          </h1>
          <p className="mt-5 max-w-[30em] font-body text-base leading-[1.55] text-nc-ink-2 nc:text-[clamp(17px,1.4vw,20px)]">
            {t("Learn in online classes with professional teachers. Practise in conversations with Canadian volunteers.")}
          </p>
          <div className="mt-8 flex flex-col gap-3 nc:flex-row nc:flex-wrap nc:items-center">
            <a href={SIGNUP_URL} className={btnPrimary} data-cta="hero">
              {t("Join Haven")}
            </a>
            <a
              href="#how"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-nc-blue px-7 py-3 text-center font-sans text-[17px] font-bold text-nc-blue no-underline hover:border-nc-blue-hover hover:text-nc-blue-hover"
            >
              {t("How it works")}
            </a>
          </div>
        </div>
        <div className="relative min-w-0 flex-[1_1_460px]">
          <CallCard />
        </div>
      </div>
    </section>
  )
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2451F1"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2.5l8 3v6.2c0 4.7-3.4 8.6-8 9.8-4.6-1.2-8-5.1-8-9.8V5.5z" />
      <rect x="8.5" y="11" width="7" height="5.5" rx="1.2" />
      <path d="M10 11V9.3a2 2 0 0 1 4 0V11" />
    </svg>
  )
}

export function TrustBanner() {
  const { t } = useTranslation()

  return (
    <section aria-label={t("Haven at a glance")} className="bg-nc-blue-soft">
      <div className={`${container} py-3 nc:py-8`}>
        <div className="nc-trust-rotate flex min-h-12 justify-center nc:flex-wrap nc:items-center nc:gap-x-12 nc:gap-y-5">
          <p className="nc-trust-a m-0 flex items-center justify-center gap-3.5 nc:border-r nc:border-nc-line nc:pr-12">
            <span className="font-body text-[15px] font-semibold text-nc-ink-2 nc:text-[clamp(15px,1.3vw,18px)]">
              {t("As featured on")}
            </span>
            <Image
              src={`${IMG}/cbc-logo.png`}
              alt={t("CBC")}
              width={455}
              height={120}
              className="block h-7 w-auto nc:h-[clamp(32px,3vw,44px)]"
            />
          </p>
          <p className="nc-trust-b m-0 flex items-center justify-center gap-3 font-body text-base font-semibold text-nc-ink nc:text-[clamp(17px,1.5vw,21px)]">
            <ShieldIcon className="size-7 shrink-0 nc:size-[clamp(30px,2.6vw,40px)]" />
            <span>{t("Haven is a registered Canadian charity")}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
