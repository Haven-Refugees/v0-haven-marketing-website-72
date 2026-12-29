import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { TOPIC_LABELS, imageUrl, issuePath } from "@/lib/dispatch/config"
import { formatIssueDate, type DispatchT } from "@/lib/dispatch/i18n"
import { contentLang } from "../content-lang"

export function LatestIssue({ issue, locale, t }: { issue: LocalizedIssue; locale: Locale; t: DispatchT }) {
  const lang = contentLang(issue.contentLocale, locale)
  const { photoPosition } = issue.meta

  return (
    <section className="dp-latest" aria-labelledby="dp-latest-title">
      <div className="dp-latest-inner">
        <div className="dp-latest-text">
          <p className="dp-eyebrow">{t("Latest issue")}</p>
          <h2 id="dp-latest-title" className="dp-latest-title" {...lang}>
            {issue.content.title}
          </h2>
          <p className="dp-latest-excerpt" {...lang}>
            {issue.content.excerpt}
          </p>
          <div className="dp-latest-meta">
            <a className="dp-btn dp-btn-primary dp-latest-btn" href={issuePath(locale, issue.slug)}>
              {t("Read this issue")}
            </a>
            <span className="dp-latest-tag">{t(TOPIC_LABELS[issue.meta.topic])}</span>
            <span className="dp-latest-tag">{formatIssueDate(issue.meta.date, locale)}</span>
          </div>
        </div>
        <div className="dp-latest-visual">
          <div className="dp-latest-circle" aria-hidden="true" />
          <div className="dp-latest-frame">
            <img
              className="dp-photo dp-pos"
              src={imageUrl(issue.meta.photo)}
              alt={issue.content.photoAlt}
              {...lang}
              style={
                {
                  "--dp-pos": photoPosition.card,
                  "--dp-pos-phone": photoPosition.cardPhone,
                } as React.CSSProperties
              }
            />
            <div className="dp-latest-dot dp-latest-dot-purple" aria-hidden="true" />
            <div className="dp-latest-dot dp-latest-dot-orange" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
