import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

/**
 * Genera `robots.txt` estáticamente permitiendo indexar todo el sitio público
 * y excluyendo rutas administrativas de desarrollo (`/keystatic`, `/api/`).
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/keystatic", "/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
