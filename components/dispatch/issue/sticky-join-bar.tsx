import { SIGNUP_URL } from "@/lib/dispatch/config"
import type { DispatchT } from "@/lib/dispatch/i18n"

/** Phone only. Sticks to the bottom of the screen and stops above the footer. */
export function StickyJoinBar({ t }: { t: DispatchT }) {
  return (
    <aside className="dp-sticky" aria-label={t("Join Haven")}>
      <span className="dp-sticky-text">{t("Get new issues first")}</span>
      <a className="dp-btn dp-btn-primary dp-sticky-btn" href={SIGNUP_URL}>
        {t("Join Haven")}
      </a>
    </aside>
  )
}
