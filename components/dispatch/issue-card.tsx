import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { TOPIC_LABELS, imageUrl, issuePath } from "@/lib/dispatch/config"
import { formatIssueDate, type DispatchT } from "@/lib/dispatch/i18n"
import { contentLang } from "./content-lang"

export function IssueCard({
  issue,
  locale,
  t,
  className,
}: {
  issue: LocalizedIssue
  locale: Locale
  t: DispatchT
  className?: string
}) {
  const lang = contentLang(issue.contentLocale, locale)
  const { photoPosition } = issue.meta

  return (
    <a
      className={className ? `dp-card ${className}` : "dp-card"}
      href={issuePath(locale, issue.slug)}
      data-topic={issue.meta.topic}
    >
      <div className="dp-card-media">
        <img
          className="dp-photo dp-pos"
          src={imageUrl(issue.meta.photo)}
          alt=""
          loading="lazy"
          decoding="async"
          style={
            {
              "--dp-pos": photoPosition.card,
              "--dp-pos-phone": photoPosition.cardPhone,
            } as React.CSSProperties
          }
        />
      </div>
      <div className="dp-card-body">
        <span className="dp-card-topic">{t(TOPIC_LABELS[issue.meta.topic])}</span>
        <h3 className="dp-card-title" {...lang}>
          {issue.content.title}
        </h3>
        <p className="dp-card-excerpt" {...lang}>
          {issue.content.excerpt}
        </p>
        <span className="dp-card-date">{formatIssueDate(issue.meta.date, locale)}</span>
      </div>
    </a>
  )
}
