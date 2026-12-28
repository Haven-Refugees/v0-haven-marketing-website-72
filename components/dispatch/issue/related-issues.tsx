import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { TOPIC_LABELS, hubPath, imageUrl, issuePath, type Topic } from "@/lib/dispatch/config"
import { formatIssueDate, type DispatchT } from "@/lib/dispatch/i18n"
import { contentLang } from "../content-lang"

function RelatedCard({ issue, locale, t }: { issue: LocalizedIssue; locale: Locale; t: DispatchT }) {
  const lang = contentLang(issue.contentLocale, locale)
  const { photoPosition } = issue.meta
  const position = photoPosition.related ?? photoPosition.card

  return (
    <a className="dp-rel-card" href={issuePath(locale, issue.slug)}>
      <div className="dp-rel-media">
        <img
          className="dp-photo dp-pos"
          src={imageUrl(issue.meta.photo)}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ "--dp-pos": position } as React.CSSProperties}
        />
      </div>
      <div className="dp-rel-body">
        <span className="dp-card-topic">{t(TOPIC_LABELS[issue.meta.topic])}</span>
        <h3 className="dp-rel-title" {...lang}>
          {issue.content.title}
        </h3>
        <p className="dp-rel-excerpt" {...lang}>
          {issue.content.excerpt}
        </p>
        <span className="dp-rel-date">{formatIssueDate(issue.meta.date, locale)}</span>
      </div>
    </a>
  )
}

export function RelatedIssues({
  issues,
  topic,
  locale,
  t,
}: {
  issues: LocalizedIssue[]
  topic: Topic
  locale: Locale
  t: DispatchT
}) {
  if (issues.length === 0) return null
  const heading = topic === "in-canada" ? t("More on refugees in Canada") : t("Keep reading")

  return (
    <section className="dp-rel" aria-labelledby="dp-rel-title">
      <div className="dp-rel-inner">
        <div className="dp-rel-head">
          <h2 id="dp-rel-title" className="dp-section-title dp-rel-heading">
            {heading}
          </h2>
          <a className="dp-rel-all dp-desktop-only" href={hubPath(locale)}>
            {t("See all issues")}
          </a>
        </div>
        <div className="dp-rel-list">
          {issues.map((issue) => (
            <RelatedCard key={issue.slug} issue={issue} locale={locale} t={t} />
          ))}
        </div>
        <a className="dp-btn dp-btn-outline dp-rel-all-btn dp-phone-only" href={hubPath(locale)}>
          {t("See all issues")}
        </a>
      </div>
    </section>
  )
}
