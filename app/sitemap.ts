import type { MetadataRoute } from "next"
import { locales } from "@/lib/i18n-config"
import { getDispatchSitemapEntries } from "@/lib/dispatch/content"
import { SITE_URL } from "@/lib/dispatch/config"

const url = (locale: string, path: string) => `${SITE_URL}/${locale}${path}`

/** Every public page that exists in all six languages. */
const ALL_LANGUAGE_PAGES = [
  "",
  "/for-canadians",
  "/about",
  "/meet-the-team",
  "/user-agreement",
  "/privacy-policy",
  "/refund-policy",
  "/referral-agreement",
]

/** For Newcomers is redesigned in English and Ukrainian; the other languages keep the previous page. */
const REDESIGNED = ["en", "uk"]
const PREVIOUS_DESIGN = ["fr", "ar", "es", "fa"]

function allLanguageEntries(path: string): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l, url(l, path)])),
    "x-default": url("en", path),
  }
  return locales.map((locale) => ({ url: url(locale, path), alternates: { languages } }))
}

function newcomersEntries(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(REDESIGNED.map((l) => [l, url(l, "/for-newcomers")])),
    "x-default": url("en", "/for-newcomers"),
  }
  return [
    ...REDESIGNED.map((locale) => ({ url: url(locale, "/for-newcomers"), alternates: { languages } })),
    ...PREVIOUS_DESIGN.flatMap((locale) => [
      { url: url(locale, "/for-newcomers") },
      // Their Language Program pages until those languages get the new design.
      { url: url(locale, "/language-refugees") },
    ]),
  ]
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...ALL_LANGUAGE_PAGES.flatMap(allLanguageEntries),
    ...newcomersEntries(),
    // Dispatch lists itself only in the languages whose translations have been reviewed.
    ...getDispatchSitemapEntries(),
  ]
}
