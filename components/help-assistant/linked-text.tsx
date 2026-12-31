import { Fragment } from "react"
import { ALLOWED_LINKS } from "@/lib/help-assistant/copy"

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const ALLOWED_PATTERN = new RegExp(
  `(${[...ALLOWED_LINKS]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|")})`,
  "g",
)

const isAllowed = (part: string) => (ALLOWED_LINKS as readonly string[]).includes(part)

export function LinkedText({ text }: { text: string }) {
  const parts = text.split(ALLOWED_PATTERN)

  return (
    <>
      {parts.map((part, index) => {
        if (!isAllowed(part)) return <Fragment key={index}>{part}</Fragment>

        if (part.includes("@")) {
          return (
            <a key={index} href={`mailto:${part}`} className="hn-help-link">
              {part}
            </a>
          )
        }

        return (
          <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="hn-help-link">
            {part}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )
      })}
    </>
  )
}
