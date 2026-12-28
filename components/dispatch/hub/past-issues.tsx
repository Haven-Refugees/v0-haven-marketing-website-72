import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { DESKTOP_PAST_ISSUES_SHOWN, SHOW_MORE_STEP, TOPICS, TOPIC_LABELS } from "@/lib/dispatch/config"
import { intlLocale, type DispatchT } from "@/lib/dispatch/i18n"
import { IssueCard } from "../issue-card"
import { PastIssuesControls } from "./past-issues-controls"

export function PastIssues({ issues, locale, t }: { issues: LocalizedIssue[]; locale: Locale; t: DispatchT }) {
  if (issues.length === 0) return null
  // Filters only list topics that have past issues, so no filter is ever empty.
  const topics = TOPICS.filter((topic) => issues.some((issue) => issue.meta.topic === topic))
  const intl = intlLocale(locale)

  return (
    <section className="dp-past" aria-labelledby="dp-past-title">
      <div className="dp-past-inner">
        <PastIssuesControls
          items={issues.map((issue) => ({
            slug: issue.slug,
            topic: issue.meta.topic,
            card: <IssueCard issue={issue} locale={locale} t={t} />,
          }))}
          labels={{
            allIssues: t("All issues"),
            topics: topics.map((topic) => ({ id: topic, label: t(TOPIC_LABELS[topic]) })),
            filterGroup: t("Filter issues by topic"),
            previous: t("Previous issues"),
            next: t("Next issues"),
            counter: t("{current} of {total}"),
            counterSpoken: t("Issue {current} of {total}"),
            showMoreOne: t("Show {count} more issue"),
            showMoreOther: t("Show {count} more issues"),
          }}
          intlLocale={intl}
          pluralOne={new Intl.PluralRules(intl).select(1) === "one"}
          initialShown={DESKTOP_PAST_ISSUES_SHOWN}
          step={SHOW_MORE_STEP}
          heading={
            <h2 id="dp-past-title" className="dp-section-title dp-past-title">
              {t("Past issues")}
            </h2>
          }
          lede={
            <p className="dp-past-lede dp-phone-only">
              {t("Every issue of Dispatch from the past year, sorted by topic.")}
            </p>
          }
        />
      </div>
    </section>
  )
}
