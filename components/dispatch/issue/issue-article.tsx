import type { Locale } from "@/lib/i18n-config"
import type { LocalizedIssue } from "@/lib/dispatch/content"
import { DISCOVER_URL, SIGNUP_URL } from "@/lib/dispatch/config"
import type { DispatchT } from "@/lib/dispatch/i18n"
import { contentLang } from "../content-lang"
import { InlineText } from "../inline-text"
import { ArticleBlocks } from "./article-blocks"
import { SectionBehaviour } from "./section-behaviour"
import "./issue.css"

const SECTIONS_ID = "dp-sections"

// Opens every section before first paint on desktop, so desktop never flashes collapsed sections.
const OPEN_ON_DESKTOP = `(function(){var c=document.getElementById("${SECTIONS_ID}");if(c&&window.matchMedia("(min-width: 760px)").matches){c.querySelectorAll(":scope > details").forEach(function(d){d.open=true})}})()`

function ChevronDown() {
  return (
    <svg className="dp-sec-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

export function IssueArticle({ issue, locale, t }: { issue: LocalizedIssue; locale: Locale; t: DispatchT }) {
  const lang = contentLang(issue.contentLocale, locale)
  const { content } = issue

  return (
    <div className="dp-article-wrap">
      <div className="dp-article">
        <ArticleBlocks blocks={content.intro} locale={locale} lang={lang} t={t} />

        <div className="dp-joinbox">
          <p className="dp-joinbox-text">{t("Get new issues of Dispatch before anyone else.")}</p>
          <a className="dp-btn dp-btn-primary dp-joinbox-btn" href={SIGNUP_URL}>
            {t("Join Haven")}
          </a>
        </div>

        <div id={SECTIONS_ID} className="dp-sections">
          {content.sections.map((section, index) => (
            <details key={index} className="dp-sec" open={index === 0} suppressHydrationWarning {...lang}>
              <summary className="dp-sec-summary">
                <h2 className="dp-sec-title">
                  <InlineText text={section.heading} locale={locale} />
                </h2>
                <ChevronDown />
              </summary>
              <div className="dp-sec-body">
                <ArticleBlocks blocks={section.blocks} locale={locale} lang={lang} t={t} />
              </div>
            </details>
          ))}
        </div>
        <script dangerouslySetInnerHTML={{ __html: OPEN_ON_DESKTOP }} />
        <SectionBehaviour containerId={SECTIONS_ID} />

        <section className="dp-cta" aria-labelledby="dp-cta-title">
          <h3 id="dp-cta-title" className="dp-cta-title">
            {t("Meet a refugee who’s looking for someone to talk with")}
          </h3>
          <p className="dp-cta-text">
            {t(
              "Haven matches refugees with Canadians for 30-minute conversations in English or French. It takes no money and no teaching experience. You just show up to talk.",
            )}
          </p>
          <a className="dp-btn dp-btn-light dp-cta-btn" href={DISCOVER_URL}>
            {t("Meet someone on Haven")}
          </a>
        </section>

        {content.sources && (
          <section className="dp-sources" aria-labelledby="dp-sources-title">
            <h2 id="dp-sources-title" className="dp-sources-title">
              {t("Sources")}
            </h2>
            <ul className="dp-sources-list" {...lang}>
              {content.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url}>{source.label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="dp-signup" aria-labelledby="dp-signup-title">
          <h2 id="dp-signup-title" className="dp-signup-title">
            {t("Join Haven and get new issues first")}
          </h2>
          <p className="dp-signup-text">
            {t("Refugee and immigration news in plain language, plus a simple way to help in every issue.")}
          </p>
          <div className="dp-signup-actions">
            <a className="dp-btn dp-btn-primary dp-signup-btn" href={SIGNUP_URL}>
              {t("Join Haven")}
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
