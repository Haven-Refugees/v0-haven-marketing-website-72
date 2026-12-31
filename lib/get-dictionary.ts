import type { Locale } from "./i18n-config"

const dictionaries: Record<string, () => Promise<Record<string, string>>> = {
  en: () => import("@/messages/en.json").then((m) => m.default),
  fr: () => import("@/messages/fr.json").then((m) => m.default),
  ar: () => import("@/messages/ar.json").then((m) => m.default),
  uk: () => import("@/messages/uk.json").then((m) => m.default),
  es: () => import("@/messages/es.json").then((m) => m.default),
  fa: () => import("@/messages/fa.json").then((m) => m.default),
}

export async function getDictionary(locale: Locale): Promise<Record<string, string>> {
  const loader = dictionaries[locale]
  if (!loader) return {}
  return loader()
}
