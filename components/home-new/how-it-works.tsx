"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, MapPin } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

type Person = {
  name: string
  role: "newcomer" | "volunteer"
  from: string
  city: string
  photo: string
}

const PAIRS: [Person, Person][] = [
  [
    { name: "Larysa S.", role: "newcomer", from: "From Ukraine", city: "Resettling in Vancouver", photo: "larysa" },
    { name: "Erika", role: "volunteer", from: "From Canada", city: "Lives in Calgary", photo: "erika" },
  ],
  [
    { name: "Yasin", role: "newcomer", from: "From Iran", city: "Resettling in Toronto", photo: "yasin" },
    { name: "Skylar G.", role: "volunteer", from: "From Canada", city: "Lives in Edmonton", photo: "skylar" },
  ],
  [
    { name: "Alexandra R.", role: "newcomer", from: "From Colombia", city: "Resettling in Toronto", photo: "alexandra" },
    { name: "Donna P.", role: "volunteer", from: "From Canada", city: "Lives in Cambridge", photo: "donna" },
  ],
]

const STEPS = [
  {
    badge: "coral",
    title: "Create your profile",
    text: "Share a few things about you, like your hobbies, languages and city. It's how the right people find you.",
  },
  {
    badge: "purple",
    title: "Browse and say hello",
    text: "Look through profiles by city, language or country of origin, and message anyone who catches your eye.",
  },
  {
    badge: "coral-light",
    title: "Hop on a video call",
    text: "Pick a time that works in the chat, then meet by video.",
  },
]

const ROTATE_MS = 6000
const FADE_OUT_MS = 340

const photoSrc = (photo: string) => `/images/home-new/people/${photo}.jpg`

function ProfileCard({ person }: { person: Person }) {
  const { t } = useTranslation()
  const firstName = person.name.split(" ")[0]

  return (
    <article className="hn-profile">
      <img src={photoSrc(person.photo)} alt="" width={360} height={360} className="hn-profile-photo" />
      <span className={`hn-profile-tag hn-profile-tag-${person.role}`}>
        {person.role === "newcomer" ? t("Newcomer") : t("Volunteer")}
      </span>
      <h3 className="hn-profile-name">{person.name}</h3>
      <ul className="hn-profile-meta">
        <li>
          <Globe size={18} aria-hidden="true" />
          {t(person.from)}
        </li>
        <li>
          <MapPin size={18} aria-hidden="true" />
          {t(person.city)}
        </li>
      </ul>
      <a href="https://app.findhaven.org/discover" className="hn-profile-btn">
        {t("Meet people like {name}").replace("{name}", firstName)}
      </a>
    </article>
  )
}

function ProfileRotator() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [paused, setPaused] = useState(false)
  const swapTimer = useRef<number | null>(null)

  const goTo = (next: number) => {
    if (next === index || leaving) return
    setLeaving(true)
    swapTimer.current = window.setTimeout(() => {
      setIndex(next)
      setLeaving(false)
    }, FADE_OUT_MS)
  }

  useEffect(() => {
    PAIRS.flat().forEach((p) => {
      const img = new Image()
      img.src = photoSrc(p.photo)
    })
    return () => {
      if (swapTimer.current) window.clearTimeout(swapTimer.current)
    }
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setTimeout(() => goTo((index + 1) % PAIRS.length), ROTATE_MS)
    return () => window.clearTimeout(id)
    // goTo is recreated each render; the timer only needs to restart when these change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused])

  const [newcomer, volunteer] = PAIRS[index]

  return (
    <div
      className="hn-how-people"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="hn-how-blob" aria-hidden="true" />
      <div className="hn-how-cards" data-leaving={leaving}>
        <ProfileCard person={newcomer} />
        <ProfileCard person={volunteer} />
      </div>
      <div className="hn-how-dots">
        {PAIRS.map((pair, i) => (
          <button
            key={pair[0].photo}
            type="button"
            className="hn-how-dot"
            aria-label={`${t("Show profiles")} ${i + 1}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  )
}

export function HomeNewHowItWorks() {
  const { t } = useTranslation()

  return (
    <section className="hn-how hn-section" aria-labelledby="hn-how-title">
      <div className="hn-container hn-how-grid">
        <div className="hn-how-intro">
          <h2 id="hn-how-title" className="hn-how-title">
            <span>{t("Pick who you talk to.")}</span> <span>{t("Then hop on a video call.")}</span>
          </h2>
          <p className="hn-how-text">
            {t(
              "Talk about anything: your city, your work, your favourite recipe. A 30-minute call is great practice for newcomers, and an easy way to help.",
            )}
          </p>
        </div>

        <div className="hn-how-cta">
          <a href="https://app.findhaven.org/signup" className="hn-how-btn">
            {t("Get started")}
          </a>
        </div>

        <ProfileRotator />

        <ol className="hn-how-steps">
          {STEPS.map((step, i) => (
            <li key={step.title} className="hn-step">
              <span className={`hn-step-badge hn-step-badge-${step.badge}`} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="hn-step-title">{t(step.title)}</h3>
              <p className="hn-step-text">{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
