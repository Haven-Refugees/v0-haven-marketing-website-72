import { HomeNewHeader } from "@/components/home-new/header"
import { HomeNewFooter } from "@/components/home-new/footer"
import "@/components/home-new/home-new.css"
import "./dispatch.css"

/** The live header and footer around a Dispatch page. Everything Dispatch adds is scoped under .dp. */
export function DispatchShell({
  skipLabel,
  children,
  beforeFooter,
}: {
  skipLabel: string
  children: React.ReactNode
  /** Rendered between main and the footer, so a sticky bar stops above the footer. */
  beforeFooter?: React.ReactNode
}) {
  return (
    <div className="hn dp">
      <a className="dp-skip" href="#main">
        {skipLabel}
      </a>
      <HomeNewHeader />
      <main id="main" tabIndex={-1} className="dp-main">
        {children}
      </main>
      {beforeFooter}
      <HomeNewFooter />
    </div>
  )
}
