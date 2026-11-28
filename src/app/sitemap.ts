import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllEvents, getAllPosts } from "@/lib/content";

export const dynamic = "force-static";

/**
 * Genera `sitemap.xml` estáticamente durante `npm run build` incluyendo todas
 * las secciones fijas más cada artículo publicado y cada evento registrado.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, events] = await Promise.all([getAllPosts(), getAllEvents()]);

  const staticRoutes: MetadataRoute.Sitemap = siteConfig.navItems.map((item) => ({
    url: `${siteConfig.url}${item.href === "/" ? "" : item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === "/" || item.href === "/blog" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const eventRoutes: MetadataRoute.Sitemap = events.map((event) => ({
    url: `${siteConfig.url}/eventos/${event.slug}`,
    lastModified: new Date(event.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes, ...eventRoutes];
}
