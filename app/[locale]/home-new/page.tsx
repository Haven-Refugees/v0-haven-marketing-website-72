import type { Metadata } from "next"
import { HomeNewHeader } from "@/components/home-new/header"
import "@/components/home-new/home-new.css"

export const metadata: Metadata = {
  title: "Haven | Refugee Resettlement Canada",
  description:
    "Haven is a registered Canadian charity that makes it easier for Canadians to help refugees start life in Canada through language practice, networking, and community building.",
  robots: { index: false, follow: false },
}

export default function HomeNewPage() {
  return (
    <div className="hn">
      <HomeNewHeader />
      <main>
        <div aria-hidden="true" style={{ height: 720, background: "var(--hn-placeholder)" }} />
        <div style={{ height: 1200 }} />
      </main>
    </div>
  )
}
