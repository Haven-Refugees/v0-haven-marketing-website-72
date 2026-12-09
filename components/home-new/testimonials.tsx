"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { useTranslation } from "@/lib/i18n"

type Testimonial = {
  name: string
  role: string
  quote: string
  photo: string
  position: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Barb",
    role: "volunteer in Toronto",
    quote:
      "“I had no expectations at all. I’ve never dealt with refugees before, so I was totally open. I’ve been surprised by how easy it is to chat with them — it’s truly appreciated.”",
    photo: "/images/home-new/testimonials/barb.jpg",
    position: "55% 28%",
  },
  {
    name: "Ryan B.",
    role: "volunteer",
    quote:
      "“What my refugee partners and I talk about is just regular day-to-day stuff… ‘What were you up to today? How was your day at work?’ And that conversation will be different each time because every day is different.”",
    photo: "/images/home-new/testimonials/ryan.jpg",
    position: "50% 18%",
  },
]

const DESKTOP_QUERY = "(min-width: 760px)"
const DESKTOP_INTERVAL = 7000
const PHONE_INTERVAL = 40000
const SWIPE_THRESHOLD = 40

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const update = () => setMatches(mql.matches)
    update()
    mql.addEventListener("change", update)
    return () => mql.removeEventListener("change", update)
  }, [query])
  return matches
}

function usePageVisible() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible")
    update()
    document.addEventListener("visibilitychange", update)
    return () => document.removeEventListener("visibilitychange", update)
  }, [])
  return visible
}

export function HomeNewTestimonials() {
  const { t, locale } = useTranslation()
  const isRtl = locale === "ar" || locale === "fa"
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const pageVisible = usePageVisible()

  const paused = reduceMotion || !pageVisible || (isDesktop && (hovered || focused))

  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(
      () => setActive((i) => (i + 1) % TESTIMONIALS.length),
      isDesktop ? DESKTOP_INTERVAL : PHONE_INTERVAL,
    )
    return () => window.clearTimeout(id)
  }, [active, paused, isDesktop])

  const dotLabel = (name: string) => t("Show {name}’s story").replace("{name}", name)

  const dots = (variant: "desk" | "phone") => (
    <div className={`hn-tst-dots hn-tst-dots-${variant}`}>
      {TESTIMONIALS.map((item, i) => (
        <button
          key={item.name}
          type="button"
          className="hn-tst-dot"
          aria-label={dotLabel(item.name)}
          aria-pressed={i === active}
          onClick={() => setActive(i)}
        >
          <span aria-hidden="true" />
        </button>
      ))}
    </div>
  )

  return (
    <section
      className="hn-tst"
      aria-roledescription="carousel"
      aria-label={t("Volunteer stories")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
      }}
    >
      <div className="hn-tst-desk">
        <div className="hn-tst-stack">
          {TESTIMONIALS.map((item, i) => {
            const current = i === active
            const imgStyle = { objectPosition: item.position } as CSSProperties
            return (
              <figure
                key={item.name}
                className="hn-tst-card"
                data-active={current}
                tabIndex={current ? 0 : -1}
                aria-hidden={!current}
                inert={!current}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${TESTIMONIALS.length}`}
              >
                <div className="hn-tst-cover" aria-hidden="true">
                  <img src={item.photo} alt="" className="hn-tst-cover-img" style={imgStyle} />
                  <span className="hn-tst-pill">
                    {item.name}
                    <span className="hn-tst-pill-hint"> · {t("hover to read")}</span>
                  </span>
                </div>
                <div className="hn-tst-content">
                  <img src={item.photo} alt="" className="hn-tst-avatar" style={imgStyle} width={128} height={128} />
                  <blockquote className="hn-tst-quote">
                    <p>{t(item.quote)}</p>
                  </blockquote>
                  <figcaption className="hn-tst-caption">
                    <strong>{item.name}</strong>, {t(item.role)}
                  </figcaption>
                </div>
              </figure>
            )
          })}
        </div>
        {dots("desk")}
      </div>

      <div className="hn-tst-phone">
        <div
          className="hn-tst-stack hn-tst-swipe"
          onPointerDown={(e) => {
            swipeStart.current = { x: e.clientX, y: e.clientY }
          }}
          onPointerUp={(e) => {
            const start = swipeStart.current
            swipeStart.current = null
            if (!start) return
            const dx = e.clientX - start.x
            const dy = e.clientY - start.y
            if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return
            const step = (dx < 0 ? 1 : -1) * (isRtl ? -1 : 1)
            setActive((i) => (i + step + TESTIMONIALS.length) % TESTIMONIALS.length)
          }}
          onPointerCancel={() => {
            swipeStart.current = null
          }}
        >
          {TESTIMONIALS.map((item, i) => {
            const current = i === active
            return (
              <figure
                key={item.name}
                className="hn-tst-row"
                data-active={current}
                aria-hidden={!current}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${TESTIMONIALS.length}`}
              >
                <img
                  src={item.photo}
                  alt=""
                  className="hn-tst-row-img"
                  style={{ objectPosition: item.position }}
                  width={72}
                  height={72}
                />
                <div>
                  <figcaption className="hn-tst-row-name">
                    {item.name}
                    <span> · {t(item.role)}</span>
                  </figcaption>
                  <blockquote className="hn-tst-row-quote">
                    <p>{t(item.quote)}</p>
                  </blockquote>
                </div>
              </figure>
            )
          })}
        </div>
        {dots("phone")}
      </div>
    </section>
  )
}
