"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, Menu, X } from "lucide-react"
import { localeNames, useTranslation } from "@/lib/i18n"
import { IMG, LOGIN_URL, SIGNUP_URL } from "./data"
import { btnOutline } from "./styles"

const NAV = [
  { label: "For newcomers", path: "/for-newcomers", current: true },
  { label: "For Canadians", path: "/for-canadians" },
  { label: "About", path: "/about" },
]

const MOBILE_QUERY = "(max-width: 759.98px)"

function LanguageLink({ className = "" }: { className?: string }) {
  const { t, locale } = useTranslation()
  const other = locale === "uk" ? "en" : "uk"
  const code = locale.toUpperCase()

  return (
    <a
      href={`/${other}/for-newcomers`}
      hrefLang={other}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-sans text-[15px] font-semibold text-nc-ink no-underline hover:text-nc-blue ${className}`}
      aria-label={`${code}, ${t("change language")}. ${t("Currently")} ${localeNames[locale]}`}
      onClick={(event) => {
        if (!window.location.hash) return
        event.preventDefault()
        window.location.assign(`/${other}/for-newcomers${window.location.hash}`)
      }}
    >
      <Globe size={18} strokeWidth={1.8} aria-hidden="true" />
      <span>{code}</span>
    </a>
  )
}

export function NewcomersHeader() {
  const { t, link, locale } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      menuButton.current?.focus()
    }
    const mql = window.matchMedia(MOBILE_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      if (!event.matches) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    mql.addEventListener("change", onChange)
    return () => {
      document.removeEventListener("keydown", onKey)
      mql.removeEventListener("change", onChange)
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        solid
          ? "border-nc-line bg-white shadow-[0_6px_20px_rgba(33,31,43,0.06)]"
          : "border-transparent bg-nc-lilac"
      }`}
    >
      <div className="mx-auto flex min-h-[70px] w-full max-w-[1200px] items-center justify-between gap-3 px-4 py-3 nc:min-h-[84px] nc:px-6">
        <a href={`/${locale}`} aria-label={t("Haven home")} className="inline-flex shrink-0 items-center rounded-md">
          <img
            src={`${IMG}/haven-logo.png`}
            alt=""
            width={191}
            height={42}
            className="h-auto w-[116px] min-[380px]:w-[132px] nc:w-[152px]"
          />
        </a>

        <div className="hidden min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-1 nc:flex lg:gap-x-4">
          <nav aria-label={t("Main")}>
            <ul className="m-0 flex list-none flex-wrap items-center justify-end gap-1 p-0 lg:gap-3">
              {NAV.map((item) => (
                <li key={item.path}>
                  <a
                    href={link(item.path)}
                    aria-current={item.current ? "page" : undefined}
                    className="inline-flex min-h-11 items-center rounded-full px-3 font-sans text-[15px] font-semibold text-nc-ink no-underline hover:text-nc-blue"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageLink />
          <a href={LOGIN_URL} className={btnOutline}>
            {t("Log in")}
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-nc-blue px-6 py-2.5 text-center font-sans text-[15px] font-bold text-white no-underline hover:bg-nc-blue-hover hover:text-white"
          >
            {t("Join Haven")}
          </a>
        </div>

        <div className="flex min-w-0 items-center justify-end gap-1 min-[380px]:gap-2 nc:hidden">
          <a
            href={LOGIN_URL}
            className="inline-flex min-h-11 min-w-0 shrink items-center px-1.5 text-center font-sans text-[15px] font-bold leading-tight text-nc-ink no-underline"
          >
            {t("Log in")}
          </a>
          <a
            href={SIGNUP_URL}
            className="inline-flex min-h-11 min-w-0 shrink items-center justify-center rounded-[22px] bg-nc-blue px-3.5 py-2 text-center font-sans text-[15px] font-bold leading-tight text-white no-underline hover:text-white"
          >
            {t("Join Haven")}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-nc-ink"
            aria-expanded={open}
            aria-controls="nc-mobile-menu"
            aria-label={open ? t("Close menu") : t("Open menu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="nc-mobile-menu" className="border-t border-nc-line bg-white nc:hidden">
          <nav aria-label={t("Main")} className="mx-auto w-full max-w-[1200px] px-4 pb-4 pt-2">
            <ul className="m-0 flex list-none flex-col p-0">
              {NAV.map((item) => (
                <li key={item.path} className="border-b border-nc-line">
                  <a
                    href={link(item.path)}
                    aria-current={item.current ? "page" : undefined}
                    className="flex min-h-12 items-center font-sans text-[17px] font-semibold text-nc-ink no-underline"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
            <LanguageLink className="mt-3 -ml-2" />
          </nav>
        </div>
      )}
    </header>
  )
}
