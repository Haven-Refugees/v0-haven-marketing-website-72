"use client"

import { useLayoutEffect, useState, type RefObject } from "react"

/**
 * Reports whether a header's desktop links no longer fit beside its logo, for example at 200% zoom
 * or with longer translations. Headers then show their menu-button layout instead. Where the links
 * fit, nothing changes. It re-measures whenever the header bar is resized or fonts finish loading.
 */
export function useHeaderCollapse(
  barRef: RefObject<HTMLElement | null>,
  logoRef: RefObject<HTMLElement | null>,
  desktopRef: RefObject<HTMLElement | null>,
): boolean {
  const [collapsed, setCollapsed] = useState(false)
  const [measureKey, setMeasureKey] = useState(0)

  useLayoutEffect(() => {
    const bar = barRef.current
    if (!bar) return
    let lastWidth = bar.clientWidth
    const remeasure = () => {
      setCollapsed(false)
      setMeasureKey((k) => k + 1)
    }
    const observer = new ResizeObserver(() => {
      if (bar.clientWidth === lastWidth) return
      lastWidth = bar.clientWidth
      remeasure()
    })
    observer.observe(bar)
    document.fonts?.ready.then(remeasure)
    return () => observer.disconnect()
  }, [barRef])

  useLayoutEffect(() => {
    if (collapsed) return
    const bar = barRef.current
    const logo = logoRef.current
    const desktop = desktopRef.current
    // Hidden on phones by CSS, where the menu layout already applies.
    if (!bar || !logo || !desktop || !desktop.offsetWidth) return

    // Measured as laid out, so a header that already stays on screen (even with a label on two
    // lines, or reaching into the side margin) is left exactly as it was. The switch happens
    // only when a link would go past the header's edge, which is the edge of the screen.
    const barRect = bar.getBoundingClientRect()
    const rect = desktop.getBoundingClientRect()
    const rtl = getComputedStyle(bar).direction === "rtl"
    const overflow = desktop.scrollWidth - desktop.clientWidth
    const pastEdge = rtl ? barRect.left - (rect.left - overflow) : rect.right + overflow - barRect.right
    if (pastEdge > 0.5) setCollapsed(true)
  }, [collapsed, measureKey, barRef, logoRef, desktopRef])

  return collapsed
}
