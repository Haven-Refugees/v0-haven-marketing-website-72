"use client"

import { useTranslation, locales, localeNames, type Locale } from "@/lib/i18n"
import { languageButtonLabel } from "@/lib/language-label"
import { Globe } from "lucide-react"
import { useState, useRef, useEffect, useId } from "react"
import { usePathname } from "next/navigation"

// Pages whose sections (#how, #program…) exist in these languages, so a language switch can keep the #section.
const SECTIONED_PAGES: Record<string, readonly Locale[]> = {
  "/for-newcomers": ["en", "uk"],
}

export function LanguageSwitcher({ campaignLanguage, onCampaignLanguageChange }: { campaignLanguage?: Locale; onCampaignLanguageChange?: (locale: Locale) => void } = {}) {
  const { locale, t } = useTranslation()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const listId = useId()
  const shownLocale = campaignLanguage ?? locale

  useEffect(() => {
    if (!open) return
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      // Close only this dropdown, not a menu it sits in.
      event.stopPropagation()
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKey, true)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKey, true)
    }
  }, [open])

  function switchLocale(newLocale: Locale) {
    if (onCampaignLanguageChange) {
      onCampaignLanguageChange(newLocale)
      return
    }
    const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/"
    const keepsSections = SECTIONED_PAGES[pathWithoutLocale]?.includes(newLocale)
    window.location.href = `/${newLocale}${pathWithoutLocale}${keepsSections ? window.location.hash : ""}`
  }

  return (
    <div
      className="relative"
      ref={ref}
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="header-focus flex min-h-11 items-center gap-1.5 rounded-md px-1 text-muted-foreground hover:text-foreground transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={languageButtonLabel({ code: shownLocale, current: shownLocale, pageLocale: locale, t })}
      >
        <Globe className="w-5 h-5" aria-hidden="true" />
        <span className="text-sm uppercase" aria-hidden="true">{shownLocale}</span>
      </button>

      {open && (
        <ul id={listId} className="absolute end-0 top-full mt-2 bg-background border border-border rounded-lg shadow-lg py-1 min-w-[160px] z-50 list-none m-0 p-1">
          {locales.map((loc) => (
            <li key={loc}>
              <button
                type="button"
                lang={loc}
                aria-current={loc === shownLocale ? "true" : undefined}
                onClick={() => {
                  switchLocale(loc)
                  setOpen(false)
                }}
                className={`header-focus w-full text-start px-4 py-2.5 text-sm rounded-md hover:bg-muted transition-colors ${
                  loc === shownLocale ? "font-semibold text-foreground" : "text-muted-foreground"
                }`}
              >
                {localeNames[loc]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
