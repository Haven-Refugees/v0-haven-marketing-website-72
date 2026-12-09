import { permanentRedirect } from "next/navigation"

// The new homepage launched at /{locale}; keep previously shared /home-new links working
export default async function HomeNewRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  permanentRedirect(`/${locale}`)
}
