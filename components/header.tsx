"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useTranslation } from "@/lib/i18n"
import { useHeaderCollapse } from "@/lib/use-header-collapse"
import { useTrackingLink } from "@/components/tracking-provider"
import { LanguageSwitcher } from "@/components/language-switcher"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const FOCUS = "header-focus"

export function Header({ campaignLanguage, onCampaignLanguageChange, uccMobileHeader, joinHref }: { campaignLanguage?: "en" | "uk"; onCampaignLanguageChange?: (locale: "en" | "uk") => void; uccMobileHeader?: boolean; joinHref?: string } = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const { t, link } = useTranslation()
  const pathname = usePathname()
  const withTracking = useTrackingLink()
  const barRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  // At 200% zoom or with a longer translation the desktop links can run off the screen;
  // the menu-button layout takes over only then.
  const collapsed = useHeaderCollapse(barRef, logoRef, desktopRef)
  const desktopClass = collapsed ? "hidden" : uccMobileHeader ? "hidden lg:flex" : "hidden md:flex"
  const mobileOnlyClass = collapsed ? "" : uccMobileHeader ? "lg:hidden" : "md:hidden"

  const current = (path: string) => (pathname === link(path) ? "page" : undefined)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMobileMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [mobileMenuOpen])

  const switcher = (
    <LanguageSwitcher campaignLanguage={campaignLanguage} onCampaignLanguageChange={onCampaignLanguageChange ? (locale) => { if (locale === "en" || locale === "uk") onCampaignLanguageChange(locale) } : undefined} />
  )

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] bg-white backdrop-blur-md border-b border-border">
      <div ref={barRef} className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link ref={logoRef} href={link("/")} className={`flex items-center rounded-md ${FOCUS}`}>
          <img 
            src="/images/haven-logo.png" 
            alt="Haven" 
            width={130}
            height={40}
          />
        </Link>

        <div ref={desktopRef} className={`${desktopClass} items-center gap-4 lg:gap-6`}>
          <Link href={link("/for-newcomers")} aria-current={current("/for-newcomers")} className={`font-body text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold transition-colors text-sm lg:text-base whitespace-nowrap rounded-md ${FOCUS}`}>
            {t("For Newcomers")}
          </Link>
          <Link href={link("/for-canadians")} aria-current={current("/for-canadians")} className={`font-body text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold transition-colors text-sm lg:text-base whitespace-nowrap rounded-md ${FOCUS}`}>
            {t("For Canadians")}
          </Link>
          <NavigationMenu className="z-50">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  className={`h-auto p-0 bg-transparent text-muted-foreground hover:text-foreground hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:text-foreground font-body font-normal text-sm lg:text-base cursor-pointer whitespace-nowrap focus-visible:ring-0 ${FOCUS}`}
                >
                  {t("About Haven")}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="min-w-48">
                  <NavigationMenuLink asChild>
                    <Link
                      href={link("/about")}
                      aria-current={current("/about")}
                      className={`block select-none rounded-md p-3 leading-none no-underline transition-colors text-popover-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${FOCUS}`}
                    >
                      <div className="text-sm font-body font-medium leading-none">{t("Our Vision")}</div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link
                      href={link("/meet-the-team")}
                      aria-current={current("/meet-the-team")}
                      className={`block select-none rounded-md p-3 leading-none no-underline transition-colors text-popover-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${FOCUS}`}
                    >
                      <div className="text-sm font-body font-medium leading-none">{t("Meet the Team")}</div>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          {switcher}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className={`lg:size-default ${FOCUS}`}>
              <Link href={withTracking("https://app.findhaven.org/login")}>{campaignLanguage === "uk" ? "Увійти" : t("Log In")}</Link>
            </Button>
            <Button variant="primary" size="sm" asChild className={`lg:size-default ${FOCUS}`}>
              <Link href={withTracking(joinHref ?? "https://app.findhaven.org/signup")}>{campaignLanguage === "uk" ? "Приєднатися" : t("Join Haven")}</Link>
            </Button>
          </div>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={`${mobileOnlyClass} p-2 rounded-md ${FOCUS}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="site-mobile-menu"
          aria-label={mobileMenuOpen ? t("Close menu") : t("Open menu")}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="site-mobile-menu" className={`${mobileOnlyClass} bg-background border-t border-border max-h-[calc(100dvh-var(--header-h))] overflow-y-auto`}>
          <nav aria-label={t("Main navigation")} className="flex flex-col p-6 gap-4">
            <Link 
              href={link("/for-newcomers")} 
              aria-current={current("/for-newcomers")}
              className={`font-body text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold transition-colors py-2 rounded-md ${FOCUS}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("For Newcomers")}
            </Link>
            <Link 
              href={link("/for-canadians")} 
              aria-current={current("/for-canadians")}
              className={`font-body text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold transition-colors py-2 rounded-md ${FOCUS}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("For Canadians")}
            </Link>
            <div>
              <button
                type="button"
                onClick={() => setAboutOpen(!aboutOpen)}
                aria-expanded={aboutOpen}
                aria-controls="site-mobile-about"
                className={`flex items-center justify-between w-full font-body text-muted-foreground hover:text-foreground transition-colors py-2 rounded-md ${FOCUS}`}
              >
                {t("About Haven")}
                <ChevronDown aria-hidden="true" className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              {aboutOpen && (
                <div id="site-mobile-about" className="pl-4 flex flex-col gap-2 mt-2">
                  <Link
                    href={link("/about")}
                    aria-current={current("/about")}
                    className={`font-body text-muted-foreground hover:text-foreground transition-colors py-2 rounded-md ${FOCUS}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("Our Vision")}
                  </Link>
                  <Link
                    href={link("/meet-the-team")}
                    aria-current={current("/meet-the-team")}
                    className={`font-body text-muted-foreground hover:text-foreground transition-colors py-2 rounded-md ${FOCUS}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("Meet the Team")}
                  </Link>
                </div>
              )}
            </div>
            <div className="py-2">{switcher}</div>
            <div className="flex flex-col gap-3 pt-4 border-t border-border">
              <Button variant="outline" asChild className={`w-full ${FOCUS}`}>
                <Link href={withTracking("https://app.findhaven.org/login")}>{campaignLanguage === "uk" ? "Увійти" : t("Log In")}</Link>
              </Button>
              <Button variant="primary" asChild className={`w-full ${FOCUS}`}>
                <Link href={withTracking(joinHref ?? "https://app.findhaven.org/signup")}>{campaignLanguage === "uk" ? "Приєднатися" : t("Join Haven")}</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
