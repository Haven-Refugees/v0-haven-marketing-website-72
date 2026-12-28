"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export interface PastIssueItem {
  slug: string
  topic: string
  card: React.ReactNode
}

export interface PastIssuesLabels {
  allIssues: string
  topics: { id: string; label: string }[]
  filterGroup: string
  previous: string
  next: string
  /** "{current} of {total}" */
  counter: string
  /** "Issue {current} of {total}" */
  counterSpoken: string
  /** "Show {count} more issue" and "Show {count} more issues" */
  showMoreOne: string
  showMoreOther: string
}

function fill(template: string, values: Record<string, number>, numbers: Intl.NumberFormat): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? numbers.format(values[name]) : match,
  )
}

function ChevronIcon({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg className="dp-arrow-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "previous" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  )
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Desktop: a grid showing `initialShown` issues, then "Show more" in steps of `step`.
 * Phone: a swipe carousel with a topic filter, arrow buttons and an "x of y" counter.
 * Both layouts share the same cards; CSS decides which controls apply at each width.
 */
export function PastIssuesControls({
  items,
  labels,
  intlLocale,
  pluralOne,
  initialShown,
  step,
  heading,
  lede,
}: {
  items: PastIssueItem[]
  labels: PastIssuesLabels
  intlLocale: string
  /** Whether this language uses the singular form for a count of one. */
  pluralOne: boolean
  initialShown: number
  step: number
  heading: React.ReactNode
  lede: React.ReactNode
}) {
  const [shown, setShown] = useState(initialShown)
  const [filter, setFilter] = useState<string>("all")
  const [current, setCurrent] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const focusAfterReveal = useRef<number | null>(null)

  const numbers = new Intl.NumberFormat(intlLocale)
  const filtered = items.filter((item) => filter === "all" || item.topic === filter)
  const total = filtered.length
  const remaining = Math.max(0, items.length - shown)
  const showMoreCount = Math.min(step, remaining)

  const visibleCards = useCallback((): HTMLElement[] => {
    const list = listRef.current
    if (!list) return []
    return Array.from(list.querySelectorAll<HTMLElement>(".dp-past-item:not(.dp-filtered-out) > .dp-card"))
  }, [])

  const offsetOf = useCallback((card: HTMLElement): number => {
    const list = listRef.current!
    const style = getComputedStyle(list)
    const rect = list.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    return style.direction === "rtl"
      ? cardRect.right - (rect.right - parseFloat(style.paddingRight))
      : cardRect.left - (rect.left + parseFloat(style.paddingLeft))
  }, [])

  const goTo = useCallback(
    (index: number, focus = false) => {
      const list = listRef.current
      const cards = visibleCards()
      const card = cards[index]
      if (!list || !card) return
      if (focus) card.focus({ preventScroll: true })
      list.scrollBy({ left: offsetOf(card), behavior: prefersReducedMotion() ? "auto" : "smooth" })
      setCurrent(index)
    },
    [offsetOf, visibleCards],
  )

  // Keep the counter in step with swiping.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const cards = visibleCards()
        if (!cards.length) return
        let best = 0
        let bestDistance = Infinity
        cards.forEach((card, i) => {
          const distance = Math.abs(offsetOf(card))
          if (distance < bestDistance) {
            bestDistance = distance
            best = i
          }
        })
        setCurrent(best)
      })
    }
    list.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      list.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [offsetOf, visibleCards])

  // A new filter starts the carousel again from its first issue.
  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTo({ left: 0, behavior: "auto" })
    setCurrent(0)
  }, [filter])

  // After "Show more", move keyboard focus to the first newly shown issue.
  useEffect(() => {
    if (focusAfterReveal.current === null) return
    const index = focusAfterReveal.current
    focusAfterReveal.current = null
    listRef.current
      ?.querySelectorAll<HTMLElement>(".dp-past-item > .dp-card")
      [index]?.focus()
  }, [shown])

  const showMore = () => {
    focusAfterReveal.current = shown
    setShown((n) => Math.min(items.length, n + step))
  }

  const onListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
    if (!window.matchMedia("(max-width: 759.98px)").matches) return
    const cards = visibleCards()
    const focused = cards.indexOf(document.activeElement as HTMLElement)
    if (focused === -1) return
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const forward = (event.key === "ArrowRight") !== rtl
    const target = focused + (forward ? 1 : -1)
    if (target < 0 || target >= cards.length) return
    event.preventDefault()
    goTo(target, true)
  }

  const atStart = current <= 0
  const atEnd = current >= total - 1
  const counterValues = { current: Math.min(current + 1, Math.max(total, 1)), total }
  const showMoreLabel = fill(showMoreCount === 1 && pluralOne ? labels.showMoreOne : labels.showMoreOther, { count: showMoreCount }, numbers)

  return (
    <>
      <div className="dp-past-head">
        {heading}
        <div className="dp-carousel-controls dp-phone-only">
          <span className="dp-carousel-count" aria-hidden="true">
            {fill(labels.counter, counterValues, numbers)}
          </span>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {fill(labels.counterSpoken, counterValues, numbers)}
          </span>
          <button
            type="button"
            className="dp-arrow"
            aria-label={labels.previous}
            aria-disabled={atStart}
            onClick={() => !atStart && goTo(current - 1)}
          >
            <ChevronIcon direction="previous" />
          </button>
          <button
            type="button"
            className="dp-arrow"
            aria-label={labels.next}
            aria-disabled={atEnd}
            onClick={() => !atEnd && goTo(current + 1)}
          >
            <ChevronIcon direction="next" />
          </button>
        </div>
      </div>
      {lede}
      <div className="dp-filters dp-phone-only" role="group" aria-label={labels.filterGroup}>
        {[{ id: "all", label: labels.allIssues }, ...labels.topics].map((option) => (
          <button
            key={option.id}
            type="button"
            className="dp-filter"
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="dp-past-list" ref={listRef} onKeyDown={onListKeyDown}>
        {items.map((item, index) => {
          const classes = ["dp-past-item"]
          if (index >= shown) classes.push("dp-card-extra")
          if (filter !== "all" && item.topic !== filter) classes.push("dp-filtered-out")
          return (
            <div key={item.slug} className={classes.join(" ")} data-topic={item.topic}>
              {item.card}
            </div>
          )
        })}
      </div>
      {showMoreCount > 0 && (
        <div className="dp-show-more dp-desktop-only">
          <button type="button" className="dp-btn dp-btn-outline" onClick={showMore}>
            {showMoreLabel}
          </button>
        </div>
      )}
    </>
  )
}
