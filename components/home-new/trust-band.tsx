"use client"

import { useTranslation } from "@/lib/i18n"

function ShieldLockIcon() {
  return (
    <svg
      className="hn-trust-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
      />
      <rect vectorEffect="non-scaling-stroke" x="9" y="11.5" width="6" height="4.5" rx="1" />
      <path vectorEffect="non-scaling-stroke" d="M10.25 11.5V10a1.75 1.75 0 0 1 3.5 0v1.5" />
    </svg>
  )
}

export function HomeNewTrustBand() {
  const { t } = useTranslation()

  return (
    <section className="hn-trust" aria-label={t("Why people trust Haven")}>
      <div className="hn-trust-row">
        <div className="hn-trust-item hn-trust-item-press">
          <span className="hn-trust-press-label">{t("As featured on")}</span>
          <img src="/images/home-new/cbc-logo.png" alt="CBC" width={455} height={120} className="hn-trust-cbc" />
        </div>
        <div className="hn-trust-item hn-trust-item-charity">
          <ShieldLockIcon />
          <span className="hn-trust-charity-label">{t("Haven is a registered Canadian charity")}</span>
        </div>
      </div>
    </section>
  )
}
