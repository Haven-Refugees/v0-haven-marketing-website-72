import type { MetadataRoute } from "next"
import { getDispatchSitemapEntries } from "@/lib/dispatch/content"

// Matches the canonical URLs the For Newcomers page declares.
const SITE = "https://findhaven.org"

const REDESIGNED = ["en", "uk"] as const
const PREVIOUS_DESIGN = ["fr", "ar", "es", "fa"] as const

function newcomersEntries(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(REDESIGNED.map((l) => [l, `${SITE}/${l}/for-newcomers`]))
  return [
    ...REDESIGNED.map((locale) => ({
      url: `${SITE}/${locale}/for-newcomers`,
      alternates: { languages },
    })),
    // French, Arabic, Spanish and Farsi keep the previous For Newcomers and Language Program pages until they are translated.
    ...PREVIOUS_DESIGN.flatMap((locale) => [
      { url: `${SITE}/${locale}/for-newcomers` },
      { url: `${SITE}/${locale}/language-refugees` },
    ]),
  ]
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...newcomersEntries(), ...getDispatchSitemapEntries()]
}
