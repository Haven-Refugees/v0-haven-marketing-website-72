"use client"

import type { CSSProperties } from "react"
import { Mic, PhoneOff, Video } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const CALLS = "/images/home-new/calls"

type CallWindowProps = {
  main: string
  pip: string
  emoji: string
  size?: "lg" | "sm"
  className?: string
  style?: CSSProperties
}

function CallWindow({ main, pip, emoji, size = "lg", className = "", style }: CallWindowProps) {
  return (
    <div className={`hn-call hn-call-${size} ${className}`} style={style} aria-hidden="true">
      <div className="hn-call-screen">
        <img src={`${CALLS}/${main}.jpg`} alt="" className="hn-call-main" width={480} height={600} loading="lazy" />
        <img src={`${CALLS}/${pip}.jpg`} alt="" className="hn-call-pip" width={240} height={240} loading="lazy" />
        <span className="hn-call-emoji">{emoji}</span>
      </div>
      {size === "lg" && (
        <div className="hn-call-controls">
          <span className="hn-call-ctrl">
            <Mic size={15} strokeWidth={2} />
          </span>
          <span className="hn-call-ctrl">
            <Video size={15} strokeWidth={2} />
          </span>
          <span className="hn-call-ctrl hn-call-ctrl-end">
            <PhoneOff size={15} strokeWidth={2} />
          </span>
        </div>
      )}
    </div>
  )
}

export function HomeNewClosingCta() {
  const { t } = useTranslation()

  return (
    <section className="hn-cta" aria-labelledby="hn-cta-title">
      <div className="hn-cta-inner">
        <CallWindow
          main="callbig-1"
          pip="callpip-1"
          emoji="👋"
          className="hn-cta-window"
          style={{ transform: "rotate(-3deg)", marginTop: -30 }}
        />

        <div className="hn-cta-card">
          <h2 id="hn-cta-title" className="hn-cta-title">
            {t("Confidence starts with one conversation.")}
          </h2>
          <p className="hn-cta-text">
            {t(
              "Newcomers get real practice in English or French. Volunteers get an easy way to make a real difference.",
            )}
          </p>
          <a href="https://app.findhaven.org/signup" className="hn-cta-btn">
            {t("Get started")}
          </a>
          <p className="hn-cta-note">{t("Free to join.")}</p>
        </div>

        <CallWindow
          main="callbig-4"
          pip="callpip-2"
          emoji="😄"
          className="hn-cta-window"
          style={{ transform: "rotate(3deg)", marginTop: 40 }}
        />

        <div className="hn-cta-mini">
          <CallWindow main="callbig-1" pip="callpip-1" emoji="👋" size="sm" style={{ transform: "rotate(-6deg)", marginTop: 14 }} />
          <CallWindow main="callbig-4" pip="callpip-2" emoji="🙂" size="sm" style={{ marginInlineStart: -8 }} />
          <CallWindow
            main="callbig-3"
            pip="callpip-3"
            emoji="😄"
            size="sm"
            style={{ transform: "rotate(6deg)", marginInlineStart: -8, marginTop: 14 }}
          />
        </div>
      </div>
    </section>
  )
}
