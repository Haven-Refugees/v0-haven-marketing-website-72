"use client"

import { Check } from "lucide-react"
import { useTranslation } from "@/lib/i18n"

const PORTRAITS = [
  { src: "/images/home-new/vision/portrait-1.jpg", alt: "A man in a blue checked blazer smiling at Toronto City Hall" },
  { src: "/images/home-new/vision/portrait-2.jpg", alt: "A woman in a mint T-shirt smiling at Toronto City Hall" },
  { src: "/images/home-new/vision/portrait-3.jpg", alt: "A woman with long locs making a peace sign and smiling" },
  { src: "/images/home-new/vision/portrait-4.jpg", alt: "A woman in a light blue headscarf at Toronto City Hall" },
]

const MOSAIC_COLUMNS = [
  [PORTRAITS[0], PORTRAITS[2]],
  [PORTRAITS[1], PORTRAITS[3]],
]

const BENEFITS = [
  { label: "Good for refugees", tone: "lilac" },
  { label: "Good for Canadians", tone: "coral" },
  { label: "Good for Canada", tone: "blue" },
]

export function HomeNewVision() {
  const { t } = useTranslation()

  return (
    <section id="vision" className="hn-vis" aria-labelledby="hn-vis-title">
      <div className="hn-container hn-vis-inner">
        <div className="hn-vis-text">
          <h2 id="hn-vis-title" className="hn-vis-title">
            {t("Canada wins when newcomers become independent faster.")}
          </h2>
          <p className="hn-vis-body">
            {t(
              "We believe Canada should have a system that helps newcomers learn English and French and settle into their communities faster than ever before. Canadian volunteers like you make this possible, and technology helps us scale to reach newcomers from coast to coast.",
            )}
          </p>
          <ul className="hn-vis-benefits">
            {BENEFITS.map((benefit) => (
              <li key={benefit.label} className={`hn-vis-benefit hn-vis-benefit-${benefit.tone}`}>
                <span className="hn-vis-check" aria-hidden="true">
                  <Check size={18} strokeWidth={2.5} />
                </span>
                {t(benefit.label)}
              </li>
            ))}
          </ul>
          <a href="https://findhaven.org/en/about" className="hn-vis-btn">
            {t("Our vision")}
          </a>
        </div>

        <div className="hn-vis-mosaic">
          {MOSAIC_COLUMNS.map((column, i) => (
            <div key={i} className="hn-vis-col">
              {column.map((photo) => (
                <img key={photo.src} src={photo.src} alt={t(photo.alt)} width={640} height={640} loading="lazy" />
              ))}
            </div>
          ))}
        </div>

        <div className="hn-vis-strip">
          <div className="hn-vis-track">
            {[...PORTRAITS, ...PORTRAITS].map((photo, i) => {
              const duplicate = i >= PORTRAITS.length
              return (
                <img
                  key={`${photo.src}-${i}`}
                  src={photo.src}
                  alt={duplicate ? "" : t(photo.alt)}
                  aria-hidden={duplicate ? true : undefined}
                  width={640}
                  height={640}
                  loading="lazy"
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
