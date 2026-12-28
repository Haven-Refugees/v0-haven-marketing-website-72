"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { Check, ChevronDown, Globe, Menu, X } from "lucide-react"
import { localeNames, locales, useTranslation } from "@/lib/i18n"
import { languageButtonLabel } from "@/lib/language-label"
import { useHeaderCollapse } from "@/lib/use-header-collapse"

const SCROLL_THRESHOLD = 40
const MOBILE_QUERY = "(max-width: 759.98px)"
const MAX_COMPACT = 2

const NAV_LINKS = [
  { label: "For newcomers", path: "/for-newcomers" },
  { label: "For Canadians", path: "/for-canadians" },
  { label: "About", path: "/about" },
]

const LOGIN_URL = "https://app.findhaven.org/login"
const SIGNUP_URL = "https://app.findhaven.org/signup"

export function HomeNewHeader() {
  const { t, link, locale } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(0)
  const [measureKey, setMeasureKey] = useState(0)
  const barRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  const collapsed = useHeaderCollapse(barRef, logoRef, desktopRef)

  // The menu panel belongs to the menu-button layout; close it once the desktop links fit again.
  useEffect(() => {
    if (!collapsed && !window.matchMedia(MOBILE_QUERY).matches) setMenuOpen(false)
  }, [collapsed])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const mql = window.matchMedia(MOBILE_QUERY)
    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    mql.addEventListener("change", onChange)
    document.addEventListener("keydown", onKey)
    return () => {
      mql.removeEventListener("change", onChange)
      document.removeEventListener("keydown", onKey)
    }
  }, [menuOpen])

  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const remeasure = () => {
      setCompact(0)
      setMeasureKey((k) => k + 1)
    }
    const observer = new ResizeObserver(remeasure)
    observer.observe(bar)
    document.fonts?.ready.then(remeasure)
    return () => observer.disconnect()
  }, [])

  // Steps down one level at a time until the phone header fits, before the browser paints
  useLayoutEffect(() => {
    const bar = barRef.current
    const logo = logoRef.current
    const group = mobileRef.current
    if (!bar || !logo || !group || !group.offsetWidth || compact >= MAX_COMPACT) return
    const style = getComputedStyle(bar)
    const inner = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    const gap = parseFloat(style.columnGap) || 0
    if (logo.offsetWidth + gap + group.scrollWidth > inner + 0.5) setCompact((c) => c + 1)
  }, [compact, measureKey, collapsed])

  const solid = scrolled || menuOpen

  return (
    <header className="hn-header" data-solid={solid} data-compact={compact} data-collapsed={collapsed}>
      <div ref={barRef} className="hn-container hn-header-bar">
        <a ref={logoRef} href={`/${locale}`} className="hn-logo hn-focus" aria-label={t("Haven home")}>
          <img
            src="/images/home-new/haven-logo-white.png"
            alt=""
            width={252}
            height={52}
            className="hn-logo-white"
          />
          <img
            src="/images/home-new/haven-logo.png"
            alt=""
            width={191}
            height={42}
            className="hn-logo-color"
          />
        </a>

        <div ref={desktopRef} className="hn-desktop">
          <nav aria-label={t("Main navigation")}>
            <ul className="hn-nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <a href={link(item.path)} className="hn-nav-link hn-focus">
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageMenu />
          <div className="hn-actions">
            <a href={LOGIN_URL} className="hn-btn hn-btn-login">
              {t("Log in")}
            </a>
            <a href={SIGNUP_URL} className="hn-btn hn-btn-join">
              {t("Join Haven")}
            </a>
          </div>
        </div>

        <div ref={mobileRef} className="hn-mobile">
          <a href={LOGIN_URL} className="hn-mobile-login hn-focus">
            {t("Log in")}
          </a>
          <a href={SIGNUP_URL} className="hn-btn hn-btn-join hn-btn-sm" aria-label={t("Join Haven")}>
            {compact >= 2 ? t("Join") : t("Join Haven")}
          </a>
          <button
            type="button"
            className="hn-menu-btn hn-focus"
            aria-expanded={menuOpen}
            aria-controls="hn-mobile-menu"
            aria-label={menuOpen ? t("Close menu") : t("Open menu")}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="hn-mobile-menu" className="hn-menu-panel">
          <div className="hn-container">
            <nav aria-label={t("Main navigation")}>
              <ul className="hn-menu-list">
                {NAV_LINKS.map((item) => (
                  <li key={item.path}>
                    <a href={link(item.path)} className="hn-menu-link hn-focus">
                      {t(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hn-menu-footer">
              <LanguageMenu />
              <a href={LOGIN_URL} className="hn-btn hn-btn-secondary">
                {t("Log in")}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

function LanguageMenu() {
  const { t, locale } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      e.stopPropagation()
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKey, true)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKey, true)
    }
  }, [open])

  return (
    <div className="hn-lang-wrap" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="hn-lang hn-focus"
        aria-label={languageButtonLabel({ code: locale, current: locale, pageLocale: locale, t })}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <Globe size={18} aria-hidden="true" />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown size={16} aria-hidden="true" className="hn-lang-chevron" />
      </button>
      {open && (
        <ul id={listId} className="hn-lang-menu">
          {locales.map((loc) => (
            <li key={loc}>
              <a
                href={`/${loc}`}
                hrefLang={loc}
                lang={loc}
                className="hn-lang-option"
                aria-current={loc === locale ? "true" : undefined}
              >
                {localeNames[loc]}
                {loc === locale && <Check size={16} aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
