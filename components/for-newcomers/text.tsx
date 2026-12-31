import { Fragment, type ReactNode } from "react"

/** Puts a styled element where `{token}` sits in a translated sentence, so translators can move it. */
export function fill(template: string, token: string, node: ReactNode) {
  const [before, after = ""] = template.split(token)
  return (
    <>
      {before}
      {node}
      {after}
    </>
  )
}

/** Wraps the words between *asterisks* in a translated sentence, so translators choose what is highlighted. */
export function emphasize(text: string, wrap: (words: string) => ReactNode) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <Fragment key={i}>{wrap(part)}</Fragment> : part))
}

/** Renders the designed line breaks ("\n") in a translated string. */
export function Lines({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  )
}
