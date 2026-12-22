import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { DESKTOP_PAST_ISSUES_SHOWN, SHOW_MORE_STEP, TOPIC_LABELS, type Topic } from "@/lib/dispatch/config"
import { showMoreKey, type DispatchT } from "@/lib/dispatch/i18n"
import { IssueCard } from "../issue-card"

function ChevronIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "previous" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  )
}

// Static for now: the filter, carousel arrows and "Show more" are wired up in the next step.
export function PastIssues({
  issues,
  topics,
  locale,
  t,
}: {
  issues: LocalizedIssue[]
  topics: Topic[]
  locale: Locale
  t: DispatchT
}) {
  if (issues.length === 0) return null
  const hiddenOnDesktop = Math.max(0, issues.length - DESKTOP_PAST_ISSUES_SHOWN)
  const showMoreCount = Math.min(SHOW_MORE_STEP, hiddenOnDesktop)
  const counter = { current: 1, total: issues.length }

  return (
    <section className="dp-past" aria-labelledby="dp-past-title">
      <div className="dp-past-inner">
        <div className="dp-past-head">
          <h2 id="dp-past-title" className="dp-section-title dp-past-title">
            {t("Past issues")}
          </h2>
          <div className="dp-carousel-controls dp-phone-only">
            <span className="dp-carousel-count" aria-hidden="true">
              {t("{current} of {total}", counter)}
            </span>
            <span className="sr-only" aria-live="polite">
              {t("Issue {current} of {total}", counter)}
            </span>
            <button type="button" className="dp-arrow" aria-label={t("Previous issues")}>
              <ChevronIcon direction="previous" />
            </button>
            <button type="button" className="dp-arrow" aria-label={t("Next issues")}>
              <ChevronIcon direction="next" />
            </button>
          </div>
        </div>
        <p className="dp-past-lede dp-phone-only">{t("Every issue of Dispatch from the past year, sorted by topic.")}</p>
        <div className="dp-filters dp-phone-only" role="group" aria-label={t("Filter issues by topic")}>
          <button type="button" className="dp-filter" aria-pressed="true">
            {t("All issues")}
          </button>
          {topics.map((topic) => (
            <button key={topic} type="button" className="dp-filter" aria-pressed="false">
              {t(TOPIC_LABELS[topic])}
            </button>
          ))}
        </div>
        <div className="dp-past-list">
          {issues.map((issue, index) => (
            <IssueCard
              key={issue.slug}
              issue={issue}
              locale={locale}
              t={t}
              className={index >= DESKTOP_PAST_ISSUES_SHOWN ? "dp-card-extra" : undefined}
            />
          ))}
        </div>
        {showMoreCount > 0 && (
          <div className="dp-show-more dp-desktop-only">
            <button type="button" className="dp-btn dp-btn-outline">
              {t(showMoreKey(showMoreCount, locale), { count: showMoreCount })}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
