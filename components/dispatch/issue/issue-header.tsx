import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { TOPIC_LABELS, hubPath, imageUrl } from "@/lib/dispatch/config"
import { formatIssueDate, type DispatchT } from "@/lib/dispatch/i18n"
import { contentLang } from "../content-lang"

function HavenMark({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 34 28" aria-hidden="true">
      <circle cx="12" cy="11" r="10" fill="#A87BF5" />
      <circle cx="21" cy="17" r="9" fill="#F2785A" fillOpacity="0.92" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg className="dp-crumb-sep" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function IssueHeader({ issue, locale, t }: { issue: LocalizedIssue; locale: Locale; t: DispatchT }) {
  const lang = contentLang(issue.contentLocale, locale)
  const { content, meta } = issue

  return (
    <header className="dp-issue-head">
      <div className="dp-issue-head-inner">
        <nav aria-label={t("Breadcrumb")}>
          <ol className="dp-crumbs">
            <li>
              <a href={hubPath(locale)}>{t("Dispatch")}</a>
            </li>
            <li aria-hidden="true" className="dp-crumb-sep-item">
              <Chevron />
            </li>
            <li>
              <a href={hubPath(locale)}>{t(TOPIC_LABELS[meta.topic])}</a>
            </li>
          </ol>
        </nav>
        <h1 className="dp-issue-title" {...lang}>
          {content.title}
        </h1>
        <p className="dp-issue-summary" {...lang}>
          {content.summary}
        </p>
        <div className="dp-issue-meta">
          <div className="dp-issue-byline">
            <HavenMark className="dp-issue-mark" />
            {content.byline ? (
              <span className="dp-issue-author" {...lang}>
                {content.byline}
              </span>
            ) : (
              <span className="dp-issue-author">{t("By the Haven Team")}</span>
            )}
          </div>
          <span className="dp-issue-when">{formatIssueDate(meta.date, locale)}</span>
          <span className="dp-issue-when">{t("{minutes} min read", { minutes: meta.readingMinutes })}</span>
        </div>
      </div>
    </header>
  )
}

export function IssuePhoto({ issue, locale, t }: { issue: LocalizedIssue; locale: Locale; t: DispatchT }) {
  const lang = contentLang(issue.contentLocale, locale)
  const { meta, content } = issue

  return (
    <div className="dp-issue-photo-wrap">
      <figure className="dp-issue-photo">
        <div className="dp-issue-circle" aria-hidden="true" />
        <div className="dp-issue-frame">
          <img
            className="dp-photo dp-pos"
            src={imageUrl(meta.photo)}
            alt={content.photoAlt}
            fetchPriority="high"
            {...lang}
            style={
              {
                "--dp-pos": meta.photoPosition.desktop,
                "--dp-pos-phone": meta.photoPosition.phone,
              } as React.CSSProperties
            }
          />
        </div>
        <figcaption className="dp-issue-credit">{t("Photo: {credit}", { credit: meta.photoCredit })}</figcaption>
      </figure>
    </div>
  )
}
