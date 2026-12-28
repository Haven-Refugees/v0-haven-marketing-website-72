"use client"

import { useEffect } from "react"

const DESKTOP = "(min-width: 760px)"

/**
 * Article sections are native <details>. Phones get the first one open; desktop keeps every one
 * open and not collapsible. The inline script in ArticleSections opens them before first paint on
 * desktop; this handles resizing across the breakpoint and stops desktop clicks from closing them.
 */
export function SectionBehaviour({ containerId }: { containerId: string }) {
  useEffect(() => {
    const container = document.getElementById(containerId)
    if (!container) return
    const mql = window.matchMedia(DESKTOP)
    const sections = () => Array.from(container.querySelectorAll<HTMLDetailsElement>(":scope > details"))
    const summaries = () => sections().map((d) => d.querySelector("summary")).filter(Boolean) as HTMLElement[]

    const apply = () => {
      if (mql.matches) {
        sections().forEach((d) => (d.open = true))
        summaries().forEach((s) => s.setAttribute("tabindex", "-1"))
      } else {
        summaries().forEach((s) => s.removeAttribute("tabindex"))
      }
    }
    const onClick = (event: MouseEvent) => {
      if (!mql.matches) return
      const summary = (event.target as HTMLElement).closest("summary")
      if (summary && container.contains(summary)) event.preventDefault()
    }

    apply()
    mql.addEventListener("change", apply)
    container.addEventListener("click", onClick)
    return () => {
      mql.removeEventListener("change", apply)
      container.removeEventListener("click", onClick)
    }
  }, [containerId])

  return null
}
