import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isValidLocale, type Locale } from "@/lib/i18n-config"
import { HUB_SHARE_IMAGE, absoluteUrl, hubPath, imageUrl, isDispatchListed } from "@/lib/dispatch/config"
import { getHubIssues, validateDispatchContent } from "@/lib/dispatch/content"
import { getDispatchT } from "@/lib/dispatch/i18n"
import { DispatchShell } from "@/components/dispatch/dispatch-shell"
import { HubHero } from "@/components/dispatch/hub/hub-hero"
import { LatestIssue } from "@/components/dispatch/hub/latest-issue"
import { PastIssues } from "@/components/dispatch/hub/past-issues"
import { Press } from "@/components/dispatch/hub/press"
import { JoinBand } from "@/components/dispatch/hub/join-band"

type Props = { params: Promise<{ locale: string }> }

// The root layout reads headers(), so every page renders on request, like the rest of the site.
export const dynamic = "force-dynamic"

// `next build` loads this module while collecting page data, so invalid content fails the build.
// Not generateStaticParams: that marks the route static, and headers() then errors on every request.
if (process.env.NEXT_PHASE === "phase-production-build") validateDispatchContent()

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const t = await getDispatchT(locale)
  const title = `${t("Dispatch newsletter")} | Haven`
  const description = t(
    "Every issue explains what’s happening to refugees in plain language, and how a 30-minute conversation can help someone who’s already here.",
  )
  const shareImage = { url: absoluteUrl(imageUrl(HUB_SHARE_IMAGE)), width: 1200, height: 630 }

  return {
    title,
    description,
    // Languages not yet reviewed stay out of search results.
    ...(isDispatchListed(locale) ? {} : { robots: { index: false, follow: true } }),
    // Issues are English only for now, so every language points to the English hub.
    alternates: { canonical: absoluteUrl(hubPath("en")) },
    openGraph: { title, description, url: absoluteUrl(hubPath(locale)), type: "website", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  }
}

export default async function DispatchHubPage({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!isValidLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale

  if (process.env.NODE_ENV !== "production") validateDispatchContent()
  const t = await getDispatchT(locale)
  const { latest, past } = getHubIssues(locale)
  const englishOnly = [latest, ...past].some((issue) => issue && issue.contentLocale !== locale)

  return (
    <DispatchShell skipLabel={t("Skip to main content")}>
      {englishOnly && <p className="dp-lang-note">{t("Dispatch issues are only available in English for now.")}</p>}
      <HubHero t={t} />
      {latest && <LatestIssue issue={latest} locale={locale} t={t} />}
      <PastIssues issues={past} locale={locale} t={t} />
      <Press locale={locale} t={t} />
      <JoinBand t={t} />
    </DispatchShell>
  )
}
