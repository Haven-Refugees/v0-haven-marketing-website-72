"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { useRef, useState } from "react"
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

export function Header({ campaignLanguage, onCampaignLanguageChange, uccMobileHeader, joinHref }: { campaignLanguage?: "en" | "uk"; onCampaignLanguageChange?: (locale: "en" | "uk") => void; uccMobileHeader?: boolean; joinHref?: string } = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const { t, link } = useTranslation()
  const withTracking = useTrackingLink()
  const barRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const desktopRef = useRef<HTMLDivElement>(null)
  // At 200% zoom or with a longer translation the desktop links can run off the screen;
  // the menu-button layout takes over only then.
  const collapsed = useHeaderCollapse(barRef, logoRef, desktopRef)
  const desktopClass = collapsed ? "hidden" : uccMobileHeader ? "hidden lg:flex" : "hidden md:flex"
  const mobileOnlyClass = collapsed ? "" : uccMobileHeader ? "lg:hidden" : "md:hidden"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] bg-white backdrop-blur-md border-b border-border">
      <div ref={barRef} className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <Link ref={logoRef} href={link("/")} className="flex items-center">
          <img 
            src="/images/haven-logo.png" 
            alt="Haven" 
            width={130}
            height={40}
          />
        </Link>

        <div ref={desktopRef} className={`${desktopClass} items-center gap-4 lg:gap-6`}>
          <Link href={link("/for-newcomers")} className="font-body text-muted-foreground hover:text-foreground transition-colors text-sm lg:text-base whitespace-nowrap">
            {t("For Newcomers")}
          </Link>
          <Link href={link("/for-canadians")} className="font-body text-muted-foreground hover:text-foreground transition-colors text-sm lg:text-base whitespace-nowrap">
            {t("For Canadians")}
          </Link>
          <NavigationMenu className="z-50">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger 
                  className="h-auto p-0 bg-transparent text-muted-foreground hover:text-foreground hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent data-[state=open]:text-foreground font-body font-normal text-sm lg:text-base cursor-pointer whitespace-nowrap"
                >
                  <Link href={link("/about")} className="hover:text-foreground">
                    {t("About Haven")}
                  </Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="min-w-48">
                  <NavigationMenuLink asChild>
                    <Link
                      href={link("/about")}
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors text-popover-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                    >
                      <div className="text-sm font-body font-medium leading-none">{t("Our Vision")}</div>
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link
                      href={link("/meet-the-team")}
                      className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors text-popover-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                    >
                      <div className="text-sm font-body font-medium leading-none">{t("Meet the Team")}</div>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <LanguageSwitcher campaignLanguage={campaignLanguage} onCampaignLanguageChange={onCampaignLanguageChange ? (locale) => { if (locale === "en" || locale === "uk") onCampaignLanguageChange(locale) } : undefined} />
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="lg:size-default">
              <Link href={withTracking("https://app.findhaven.org/login")}>{campaignLanguage === "uk" ? "Увійти" : t("Log In")}</Link>
            </Button>
            <Button variant="primary" size="sm" asChild className="lg:size-default">
              <Link href={withTracking(joinHref ?? "https://app.findhaven.org/signup")}>{campaignLanguage === "uk" ? "Приєднатися" : t("Join Haven")}</Link>
            </Button>
          </div>
        </div>

        <button
          className={`${mobileOnlyClass} p-2`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className={`${mobileOnlyClass} bg-background border-t border-border`}>
          <nav className="flex flex-col p-6 gap-4">
            <Link 
              href={link("/for-newcomers")} 
              className="font-body text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("For Newcomers")}
            </Link>
            <Link 
              href={link("/for-canadians")} 
              className="font-body text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("For Canadians")}
            </Link>
            <div>
              <button
                onClick={() => setAboutOpen(!aboutOpen)}
                className="flex items-center justify-between w-full font-body text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                {t("About Haven")}
                <ChevronDown className={`w-4 h-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              {aboutOpen && (
                <div className="pl-4 flex flex-col gap-2 mt-2">
                  <Link
                    href={link("/about")}
                    className="font-body text-muted-foreground hover:text-foreground transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("Our Vision")}
                  </Link>
                  <Link
                    href={link("/meet-the-team")}
                    className="font-body text-muted-foreground hover:text-foreground transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("Meet the Team")}
                  </Link>
                </div>
              )}
            </div>
            <div className="py-2">
              <LanguageSwitcher campaignLanguage={campaignLanguage} onCampaignLanguageChange={onCampaignLanguageChange ? (locale) => { if (locale === "en" || locale === "uk") onCampaignLanguageChange(locale) } : undefined} />
            </div>
            <div className="flex flex-col gap-3 pt-4 border-t border-border">
              <Button variant="outline" asChild className="w-full">
                <Link href={withTracking("https://app.findhaven.org/login")}>{campaignLanguage === "uk" ? "Увійти" : t("Log In")}</Link>
              </Button>
              <Button variant="primary" asChild className="w-full">
                <Link href={withTracking(joinHref ?? "https://app.findhaven.org/signup")}>{campaignLanguage === "uk" ? "Приєднатися" : t("Join Haven")}</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
