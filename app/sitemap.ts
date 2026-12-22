import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site-url"

const routes = ["", "/services", "/company", "/qhse", "/careers", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${siteUrl}${route}` }))
}
