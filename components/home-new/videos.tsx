"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const BLOB = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com"

const VIDEOS = [
  { src: `${BLOB}/haven-video-1-1dJnVEVC5oXcIxO0Utdg6qzPHwruin.mp4`, frame: "#FFB29D", title: "Starting over with English" },
  { src: `${BLOB}/haven-video-2-NcqtFaMVXQbzQjy7pMITuJm3qKAhuP.mp4`, frame: "#E9DEFA", title: "Helping starts with a conversation" },
  { src: `${BLOB}/haven-video-3-JrKkFDwBCZWNh3Q2YHcQf4uRwUT6fA.mp4`, frame: "#2451F1", title: "Find your conversation partner" },
  { src: `${BLOB}/haven-video-4-33hiJAqQrfpWpDkCUdcyjg9YJHOiLa.mp4`, frame: "#FFD3C6", title: "A real Haven conversation" },
  { src: `${BLOB}/haven-video-5-7HS7n1F4g02dg6j6flbFv3gJrMpPMv.mp4`, frame: "#C9A8FB", title: "Aynur's next chapter" },
  { src: `${BLOB}/haven-video-6-XjmIQzeicHIwGGsYaZLjfahWQni1Bk.mp4`, frame: "#DCE4FD", title: "Why we built Haven" },
  { src: `${BLOB}/haven-video-7-D5r8y0ape1Ve5ZL311EFEydP06yfIj.mp4`, frame: "#ECE7DE", title: "Are Haven calls awkward?" },
]

const CARD_GAP = 20

export function HomeNewVideos() {
  const { t } = useTranslation()
  const stripRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const [playing, setPlaying] = useState<number | null>(null)

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const offset = (strip.scrollWidth - strip.clientWidth) / 2
    const rtl = getComputedStyle(strip).direction === "rtl"
    strip.scrollLeft = rtl ? -offset : offset
  }, [])

  const scrollByCard = (direction: 1 | -1) => {
    const strip = stripRef.current
    const card = strip?.querySelector<HTMLElement>(".hn-vid-card")
    if (!strip || !card) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const rtl = getComputedStyle(strip).direction === "rtl" ? -1 : 1
    strip.scrollBy({ left: direction * rtl * (card.offsetWidth + CARD_GAP), behavior: reduce ? "auto" : "smooth" })
  }

  const toggle = (index: number) => {
    const video = videoRefs.current[index]
    if (!video) return
    if (video.paused) {
      videoRefs.current.forEach((other, i) => {
        if (i !== index && other && !other.paused) other.pause()
      })
      void video.play()
    } else {
      video.pause()
    }
  }

  return (
    <section className="hn-vid" aria-labelledby="hn-vid-title">
      <div className="hn-container hn-vid-header">
        <h2 id="hn-vid-title" className="hn-vid-title">
          {t("See Haven in action")}
        </h2>
        <div className="hn-vid-arrows">
          <button
            type="button"
            className="hn-vid-arrow hn-vid-arrow-prev"
            aria-label={t("Previous videos")}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hn-vid-arrow hn-vid-arrow-next"
            aria-label={t("More videos")}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={stripRef} className="hn-vid-strip" tabIndex={0} role="region" aria-label={t("Moments from Haven")}>
        <ul className="hn-vid-row">
          {VIDEOS.map((video, i) => {
            const isPlaying = playing === i
            const title = t(video.title)
            return (
              <li key={video.src} className="hn-vid-card" style={{ backgroundColor: video.frame }}>
                <div className="hn-vid-inner">
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el
                    }}
                    className="hn-vid-video"
                    src={video.src}
                    poster={`/images/home-new/videos/poster-${i + 1}.jpg`}
                    playsInline
                    preload="none"
                    onPlay={() => setPlaying(i)}
                    onPause={() => setPlaying((current) => (current === i ? null : current))}
                    onEnded={() => setPlaying((current) => (current === i ? null : current))}
                  />
                  <button
                    type="button"
                    className="hn-vid-toggle"
                    aria-label={`${isPlaying ? t("Pause video") : t("Play video")}: ${title}`}
                    onClick={() => toggle(i)}
                  >
                    {!isPlaying && (
                      <span className="hn-vid-play" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="26" height="26">
                          <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.2-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5z" fill="currentColor" />
                        </svg>
                      </span>
                    )}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
