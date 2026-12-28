import type { Locale } from "@/lib/i18n-config"
import { hubPath, issuePath } from "@/lib/dispatch/config"

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

function resolveHref(href: string, locale: Locale): string {
  if (!href.startsWith("dispatch:")) return href
  const target = href.slice("dispatch:".length)
  return target === "hub" ? hubPath(locale) : issuePath(locale, target)
}

/** Renders content text, turning [label](url) and [label](dispatch:slug) into links. */
export function InlineText({ text, locale }: { text: string; locale: Locale }) {
  const parts: React.ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(LINK)) {
    const index = match.index ?? 0
    if (index > last) parts.push(text.slice(last, index))
    parts.push(
      <a key={index} href={resolveHref(match[2], locale)}>
        {match[1]}
      </a>,
    )
    last = index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}
