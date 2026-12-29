import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isValidLocale, type Locale } from "@/lib/i18n-config"
import { absoluteUrl, imageUrl, isDispatchListed, issuePath } from "@/lib/dispatch/config"
import { getIssue, getRelatedIssues, validateDispatchContent } from "@/lib/dispatch/content"
import { getDispatchT } from "@/lib/dispatch/i18n"
import { DispatchShell } from "@/components/dispatch/dispatch-shell"
import { IssueHeader, IssuePhoto } from "@/components/dispatch/issue/issue-header"
import { IssueArticle } from "@/components/dispatch/issue/issue-article"
import { RelatedIssues } from "@/components/dispatch/issue/related-issues"
import { StickyJoinBar } from "@/components/dispatch/issue/sticky-join-bar"

type Props = { params: Promise<{ locale: string; slug: string }> }

// Same as the hub: every request renders on demand, and the build checks the content.
export const dynamic = "force-dynamic"
if (process.env.NEXT_PHASE === "phase-production-build") validateDispatchContent()

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isValidLocale(locale)) return {}
  const issue = getIssue(slug, locale)
  if (!issue) return {}
  const { content, meta } = issue
  const title = `${content.title} | Haven`
  const shareImage = absoluteUrl(imageUrl(meta.shareImage ?? meta.photo))

  return {
    title,
    description: content.excerpt,
    // Languages not yet reviewed stay out of search results.
    ...(isDispatchListed(locale) ? {} : { robots: { index: false, follow: true } }),
    // Issues are English only for now, so every language points to the English page.
    alternates: { canonical: absoluteUrl(issuePath("en", slug)) },
    openGraph: {
      title,
      description: content.excerpt,
      url: absoluteUrl(issuePath(locale, slug)),
      type: "article",
      // Share images are made at 1200×630. Issue photos vary, so their size is left to the crawler.
      images: [meta.shareImage ? { url: shareImage, width: 1200, height: 630 } : { url: shareImage, alt: content.photoAlt }],
    },
    twitter: { card: "summary_large_image", title, description: content.excerpt, images: [shareImage] },
  }
}

export default async function DispatchIssuePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params
  if (!isValidLocale(rawLocale)) notFound()
  const locale: Locale = rawLocale

  if (process.env.NODE_ENV !== "production") validateDispatchContent()
  const issue = getIssue(slug, locale)
  if (!issue) notFound()

  const t = await getDispatchT(locale)
  const related = getRelatedIssues(slug, locale)

  return (
    <DispatchShell skipLabel={t("Skip to main content")} beforeFooter={<StickyJoinBar t={t} />}>
      {issue.contentLocale !== locale && (
        <p className="dp-lang-note">{t("This article is only available in English for now.")}</p>
      )}
      <article className="dp-issue">
        <IssueHeader issue={issue} locale={locale} t={t} />
        <IssuePhoto issue={issue} locale={locale} t={t} />
        <IssueArticle issue={issue} locale={locale} t={t} />
      </article>
      <RelatedIssues issues={related} topic={issue.meta.topic} locale={locale} t={t} />
    </DispatchShell>
  )
}
