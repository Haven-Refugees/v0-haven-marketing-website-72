import type { Locale } from "@/lib/i18n-config"

// Page links are still proposed. Change them here; the route folder is app/[locale]/dispatch.
export const SITE_URL = "https://www.findhaven.org"
export const DISPATCH_PATH = "/dispatch"

// Languages whose Dispatch translations have been reviewed. Only these show the footer link to
// Dispatch and let search engines index Dispatch pages. Add a language here to turn both on.
export const REVIEWED_LOCALES: readonly Locale[] = ["en"]

export function isDispatchListed(locale: Locale): boolean {
  return REVIEWED_LOCALES.includes(locale)
}

export const SIGNUP_URL = "https://app.findhaven.org/signup"
export const DISCOVER_URL = "https://app.findhaven.org/discover"

export const IMAGE_DIR = "/images/dispatch"
export const HUB_HERO_IMAGE = "toronto-street.jpg"
export const HUB_SHARE_IMAGE = "share-image-november-2026.png"

export const TOPICS = ["in-canada", "around-the-world", "haven-updates"] as const
export type Topic = (typeof TOPICS)[number]

// English labels double as t() keys.
export const TOPIC_LABELS: Record<Topic, string> = {
  "in-canada": "In Canada",
  "around-the-world": "Around the world",
  "haven-updates": "Haven updates",
}

export const DESKTOP_PAST_ISSUES_SHOWN = 6
export const SHOW_MORE_STEP = 3

export function hubPath(locale: Locale): string {
  return `/${locale}${DISPATCH_PATH}`
}

export function issuePath(locale: Locale, slug: string): string {
  return `/${locale}${DISPATCH_PATH}/${slug}`
}

export function imageUrl(file: string): string {
  return `${IMAGE_DIR}/${file}`
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`
}
