"use client"

import { useTranslation } from "@/lib/i18n"
import { DISPATCH_PATH, isDispatchListed } from "@/lib/dispatch/config"
import { currentYear } from "@/lib/current-year"
import { languageProgramPath } from "@/lib/program-path"

const PROGRAM_PATH = "language-program"

const COLUMNS = [
  {
    title: "Volunteers",
    links: [
      { label: "How you can help", href: "/for-canadians" },
      // The FAQ is on the homepage; this works from every page, in the visitor's language.
      { label: "Volunteer questions", href: "/#faq" },
    ],
  },
  {
    title: "Newcomers",
    links: [
      { label: "How we help", href: "/for-newcomers" },
      { label: "Language Program", href: PROGRAM_PATH },
    ],
  },
  {
    title: "About Haven",
    links: [
      { label: "Our vision", href: "/about" },
      { label: "Our team", href: "/meet-the-team" },
      { label: "Dispatch newsletter", href: DISPATCH_PATH },
      { label: "Full FAQ", href: "https://findhaven.gorgias.help/en-US" },
    ],
  },
]

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/havenrefugees" },
  { label: "LinkedIn", href: "https://linkedin.com/company/havenrefugees" },
  { label: "Facebook", href: "https://www.facebook.com/people/Haven-Refugees/100091991002682/" },
]

function footerHref(href: string, locale: string, link: (path: string) => string): string {
  if (href === PROGRAM_PATH) return link(languageProgramPath(locale))
  if (href.startsWith("/#")) return `/${locale}${href.slice(1)}`
  return href.startsWith("/") ? link(href) : href
}

export function HomeNewFooter() {
  const { t, link, locale } = useTranslation()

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
                {column.links.filter((item) => item.href !== DISPATCH_PATH || isDispatchListed(locale)).map((item) => (
                  <li key={item.label}>
                    <a href={footerHref(item.href, locale, link)} className="hn-foot-link">
                      {t(item.label)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="hn-foot-bottom">
        <p suppressHydrationWarning>
          {t("© {year} Haven Refugees. Registered Canadian charity, CRA #758177547 RR 0001").replace("{year}", currentYear())}
        </p>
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
