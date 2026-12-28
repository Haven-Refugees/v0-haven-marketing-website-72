import { rtlLocales, type Locale } from "@/lib/i18n-config"
import type { IssueBlock } from "@/lib/dispatch/schema"
import type { DispatchT } from "@/lib/dispatch/i18n"
import { InlineText } from "../inline-text"

type Lang = { lang?: string; dir?: "ltr" | "rtl" }

const isRtl = (locale: Locale) => (rtlLocales as readonly string[]).includes(locale)

export function ArticleBlock({
  block,
  locale,
  lang,
  t,
}: {
  block: IssueBlock
  locale: Locale
  lang: Lang
  t: DispatchT
}) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="dp-p" {...lang}>
          <InlineText text={block.text} locale={locale} />
        </p>
      )
    case "why": {
      // Inside an English section on, say, an Arabic page, the translated label keeps the page's language.
      const pageLang = lang.lang ? { lang: locale, dir: isRtl(locale) ? ("rtl" as const) : ("ltr" as const) } : {}
      return (
        <div className="dp-why" role="note" aria-label={t("Why this matters")} {...pageLang}>
          <p className="dp-why-label">{t("Why this matters")}</p>
          <p className="dp-why-text" {...lang}>
            <InlineText text={block.text} locale={locale} />
          </p>
        </div>
      )
    }
    case "quote":
      return (
        <figure className="dp-quote" {...lang}>
          <blockquote className="dp-quote-text">
            <InlineText text={block.text} locale={locale} />
          </blockquote>
          <figcaption className="dp-quote-by">
            <InlineText text={block.attribution} locale={locale} />
          </figcaption>
        </figure>
      )
    case "list":
      return (
        <ul className="dp-list" {...lang}>
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} locale={locale} />
            </li>
          ))}
        </ul>
      )
    case "placeholder":
      return (
        <div className="dp-placeholder" {...lang}>
          <InlineText text={block.text} locale={locale} />
        </div>
      )
  }
}

export function ArticleBlocks({
  blocks,
  locale,
  lang,
  t,
}: {
  blocks: IssueBlock[]
  locale: Locale
  lang: Lang
  t: DispatchT
}) {
  return blocks.map((block, i) => <ArticleBlock key={i} block={block} locale={locale} lang={lang} t={t} />)
}
