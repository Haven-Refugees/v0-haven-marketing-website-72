import { SIGNUP_URL } from "@/lib/dispatch/config"
import type { DispatchT } from "@/lib/dispatch/i18n"

export function JoinBand({ t }: { t: DispatchT }) {
  return (
    <section className="dp-band" aria-labelledby="dp-band-title">
      <div className="dp-band-inner">
        <h2 id="dp-band-title" className="dp-band-title">
          {t("Join Haven and get new issues first")}
        </h2>
        <p className="dp-band-text">
          {t("Refugee and immigration news in plain language, plus a simple way to help in every issue.")}
        </p>
        <a className="dp-btn dp-btn-light dp-band-btn" href={SIGNUP_URL}>
          {t("Join Haven")}
        </a>
      </div>
    </section>
  )
}
