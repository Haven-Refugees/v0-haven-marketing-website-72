import { localeNames, rtlLocales, type Locale } from "./i18n-config"

/**
 * Spoken name for a language button. It starts with the code the button shows (for example "EN"),
 * so voice control users can say what they see: "EN, change language. Current language: English".
 */
export function languageButtonLabel({
  code,
  current,
  pageLocale,
  t,
}: {
  /** The code visible on the button, such as "EN". */
  code: string
  /** The language the visitor is reading now. */
  current: Locale
  /** The page's language, which sets the punctuation. */
  pageLocale: Locale
  t: (key: string) => string
}): string {
  const comma = rtlLocales.includes(pageLocale) ? "،" : ","
  return `${code.toUpperCase()}${comma} ${t("change language")}. ${t("Current language:")} ${localeNames[current]}`
}
