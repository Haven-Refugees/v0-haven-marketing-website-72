import type { Locale } from "@/lib/i18n-config"
import { getDictionary } from "@/lib/get-dictionary"
import ar from "@/messages/dispatch/ar.json"
import es from "@/messages/dispatch/es.json"
import fa from "@/messages/dispatch/fa.json"
import fr from "@/messages/dispatch/fr.json"
import uk from "@/messages/dispatch/uk.json"

export const dispatchMessages: Record<Exclude<Locale, "en">, Record<string, string>> = { fr, ar, uk, es, fa }

export type DispatchT = (key: string, vars?: Record<string, string | number>) => string

// ar keeps Western digits to match the live Arabic pages; every locale uses the Gregorian calendar.
const intlLocales: Record<Locale, string> = {
  en: "en-CA",
  fr: "fr-CA",
  ar: "ar-u-nu-latn-ca-gregory",
  uk: "uk-UA-u-ca-gregory",
  es: "es-u-ca-gregory",
  fa: "fa-IR-u-ca-gregory",
}

export function intlLocale(locale: Locale): string {
  return intlLocales[locale]
}

export async function getDispatchT(locale: Locale): Promise<DispatchT> {
  const base = locale === "en" ? {} : await getDictionary(locale)
  const own = locale === "en" ? {} : dispatchMessages[locale]
  const numbers = new Intl.NumberFormat(intlLocale(locale))

  return (key, vars) => {
    const template = own[key] ?? base[key] ?? key
    if (!vars) return template
    return template.replace(/\{(\w+)\}/g, (match, name: string) => {
      const value = vars[name]
      if (value === undefined) return match
      return typeof value === "number" ? numbers.format(value) : value
    })
  }
}

export function formatIssueDate(yearMonth: string, locale: Locale): string {
  const [year, month] = yearMonth.split("-").map(Number)
  return new Intl.DateTimeFormat(intlLocale(locale), {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)))
}

export function formatFullDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split("-").map(Number)
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

export function showMoreKey(count: number, locale: Locale): string {
  const plural = new Intl.PluralRules(intlLocale(locale)).select(count)
  return locale === "en" && plural === "one" ? "Show {count} more issue" : "Show {count} more issues"
}
