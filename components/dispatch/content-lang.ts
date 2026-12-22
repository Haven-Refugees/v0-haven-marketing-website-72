import type { Locale } from "@/lib/i18n-config"

/** lang and dir for article text shown on a page in another language, e.g. English on /ar/dispatch. */
export function contentLang(contentLocale: Locale, pageLocale: Locale): { lang?: string; dir?: "ltr" | "rtl" } {
  if (contentLocale === pageLocale) return {}
  return { lang: contentLocale, dir: contentLocale === "ar" || contentLocale === "fa" ? "rtl" : "ltr" }
}
