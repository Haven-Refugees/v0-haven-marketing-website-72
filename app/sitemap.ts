import type { MetadataRoute } from "next"
import { getDispatchSitemapEntries } from "@/lib/dispatch/content"

export default function sitemap(): MetadataRoute.Sitemap {
  return getDispatchSitemapEntries()
}
