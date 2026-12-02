"use client"

import { useTranslation } from "@/lib/i18n"

const COLUMNS = [
  {
    title: "Volunteers",
    links: [
      { label: "How you can help", href: "https://findhaven.org/en/for-canadians" },
      { label: "Volunteer questions", href: "#faq" },
    ],
  },
  {
    title: "Newcomers",
    links: [
      { label: "How we help", href: "https://findhaven.org/en/for-newcomers" },
      { label: "Classes", href: "https://findhaven.org/en/language-refugees" },
    ],
  },
  {
    title: "About Haven",
    links: [
      { label: "Our vision", href: "https://findhaven.org/en/about" },
      { label: "Our team", href: "https://findhaven.org/en/about" },
      { label: "Full FAQ", href: "https://findhaven.gorgias.help/en-US" },
    ],
  },
]

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/havenrefugees" },
  { label: "LinkedIn", href: "https://linkedin.com/company/havenrefugees" },
  { label: "Facebook", href: "https://www.facebook.com/people/Haven-Refugees/100091991002682/" },
]

export function HomeNewFooter() {
  const { t } = useTranslation()

  return (
    <footer id="about" className="hn-foot">
      <div className="hn-foot-top">
        <div className="hn-foot-brand">
          <img src="/images/home-new/haven-logo.svg" alt="Haven" width={164} height={30} className="hn-foot-logo" />
          <p className="hn-foot-about">
            {t(
              "Haven connects refugees and newcomers in Canada with volunteers for English and French conversation practice.",
            )}
          </p>
          <p className="hn-foot-charity">
            {t("Registered Canadian charity, ")}
            <a href="https://www.canadahelps.org/en/charities/haven-refugees/" className="hn-foot-inline-link">
              {t("see us on CanadaHelps")}
            </a>
          </p>
        </div>

        <nav aria-label={t("Footer")} className="hn-foot-nav">
          {COLUMNS.map((column) => (
            <div key={column.title} className="hn-foot-col">
              <h2 className="hn-foot-heading">{t(column.title)}</h2>
              <ul className="hn-foot-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="hn-foot-link">
                      {t(link.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="hn-foot-bottom">
        <p>{t("© 2026 Haven Refugees. Registered Canadian charity, CRA #758177547 RR 0001")}</p>
        <p>
          {t("Questions? ")}
          <a href="mailto:info@findhaven.org" className="hn-foot-inline-link">
            info@findhaven.org
          </a>
        </p>
        <ul className="hn-foot-social" aria-label={t("Haven on social media")}>
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a href={social.href} className="hn-foot-link" target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
