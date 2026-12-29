import type { DispatchT } from "@/lib/dispatch/i18n"
import { HUB_HERO_IMAGE, SIGNUP_URL, imageUrl } from "@/lib/dispatch/config"

const BLANK_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

export function HubHero({ t }: { t: DispatchT }) {
  return (
    <section className="dp-hero">
      {/* The phone hero has no photo, so phones get a blank pixel instead of downloading it. */}
      <picture>
        <source media="(max-width: 759.98px)" srcSet={BLANK_PIXEL} />
        <img className="dp-hero-img" src={imageUrl(HUB_HERO_IMAGE)} alt="" fetchPriority="high" />
      </picture>
      <div className="dp-hero-overlay" aria-hidden="true" />
      <div className="dp-hero-inner">
        <p className="dp-eyebrow dp-hero-eyebrow">{t("Haven Dispatch")}</p>
        <h1 className="dp-hero-title">{t("Join Haven to get Dispatch, our newsletter on refugees in Canada.")}</h1>
        <p className="dp-hero-lede dp-desktop-only">
          {t(
            "Every issue explains what’s happening to refugees in plain language, and how a 30-minute conversation can help someone who’s already here.",
          )}
        </p>
        <p className="dp-hero-lede dp-phone-only">
          {t("Refugee news in plain language, and how a 30-minute conversation can help.")}
        </p>
        <a className="dp-btn dp-btn-primary dp-hero-btn" href={SIGNUP_URL}>
          {t("Join Haven")}
        </a>
      </div>
    </section>
  )
}
