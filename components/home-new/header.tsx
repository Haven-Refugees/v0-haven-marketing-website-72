"use client"

import { useEffect, useState } from "react"
import { Globe, Menu, X } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const SCROLL_THRESHOLD = 40
const MOBILE_QUERY = "(max-width: 759.98px)"

const NAV_LINKS = [
  { label: "For newcomers", href: "https://findhaven.org/en/for-newcomers" },
  { label: "For Canadians", href: "https://findhaven.org/en/for-canadians" },
  { label: "About", href: "https://findhaven.org/en/about" },
]

const LOGIN_URL = "https://app.findhaven.org/login"
const SIGNUP_URL = "https://app.findhaven.org/signup"

export function HomeNewHeader() {
  const { t, link } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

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

  const solid = scrolled || menuOpen

  return (
    <header className="hn-header" data-solid={solid}>
      <div className="hn-container hn-header-bar">
        <a href={link("/home-new")} className="hn-logo hn-focus" aria-label={t("Haven home")}>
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

        <div className="hn-desktop">
          <nav aria-label={t("Main navigation")}>
            <ul className="hn-nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hn-nav-link hn-focus">
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageButton label={t("Language")} />
          <div className="hn-actions">
            <a href={LOGIN_URL} className="hn-btn hn-btn-login">
              {t("Log in")}
            </a>
            <a href={SIGNUP_URL} className="hn-btn hn-btn-join">
              {t("Join Haven")}
            </a>
          </div>
        </div>

        <div className="hn-mobile">
          <a href={LOGIN_URL} className="hn-mobile-login hn-focus">
            {t("Log in")}
          </a>
          <a href={SIGNUP_URL} className="hn-btn hn-btn-join hn-btn-sm">
            {t("Join Haven")}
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
                  <li key={item.href}>
                    <a href={item.href} className="hn-menu-link hn-focus">
                      {t(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hn-menu-footer">
              <LanguageButton label={t("Language")} />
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

function LanguageButton({ label }: { label: string }) {
  return (
    <button type="button" className="hn-lang hn-focus" aria-label={`${label}: English`}>
      <Globe size={18} aria-hidden="true" />
      <span aria-hidden="true">EN</span>
    </button>
  )
}
