import { cache } from "react";
import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "@root/keystatic.config";
import type { BlogCategory, ProjectStatus } from "@/config/site";
import {
  calculateReadingTime,
  extractHeadingsFromMdx,
  isFutureOrTodayDate,
} from "@/lib/utils/format";
import type {
  BlogPost,
  BlogPostSummary,
  ForjaEvent,
  ForjaEventSummary,
  OpenSourceProject,
  TeamMember,
} from "@/types/content";

/**
 * Instancia única del lector de Keystatic envuelta en `React.cache` para
 * evitar lecturas repetidas en disco durante la generación de una misma página
 * (por ejemplo entre `generateMetadata` y el componente de página).
 */
const getReader = cache(() => createReader(process.cwd(), keystaticConfig));

// ============================================================================
// 1. BLOG POSTS
// ============================================================================

export const getAllPosts = cache(async (): Promise<BlogPostSummary[]> => {
  const reader = getReader();
  const entries = await reader.collections.posts.all();

  const publishedPosts: BlogPostSummary[] = [];

  for (const { slug, entry } of entries) {
    // Regla estricta: Los borradores solo existen dentro del CMS, nunca en el sitio público
    if (entry.status !== "published") continue;

    const rawMdx = await entry.content();

    publishedPosts.push({
      slug,
      title: entry.title,
      date: entry.date,
      updatedAt: entry.updatedAt ?? null,
      summary: entry.summary,
      author: entry.author,
      coverImage: entry.coverImage ?? null,
      categories: [...entry.categories] as BlogCategory[],
      tags: [...entry.tags],
      readingTimeMinutes: calculateReadingTime(rawMdx),
      seoTitle: entry.seoTitle || null,
      seoDescription: entry.seoDescription || null,
      isDemo: entry.isDemo,
    });
  }

  // Ordenar del más reciente al más antiguo
  return publishedPosts.sort((a, b) => b.date.localeCompare(a.date));
});

export const getLatestPosts = cache(async (limit = 3): Promise<BlogPostSummary[]> => {
  const allPosts = await getAllPosts();
  return allPosts.slice(0, limit);
});

export const getPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const reader = getReader();
  const entry = await reader.collections.posts.read(slug);

  if (!entry || entry.status !== "published") {
    return null;
  }

  const [rawMdx, allPosts] = await Promise.all([entry.content(), getAllPosts()]);

  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  // Como `allPosts` está del más nuevo al más viejo:
  // `nextPost` (más reciente) es currentIndex - 1; `previousPost` (anterior cronológico) es currentIndex + 1
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  // Artículos relacionados por coincidencia de categorías o etiquetas
  const relatedPosts = allPosts
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => {
      const sharedCategories = candidate.categories.filter((cat) =>
        (entry.categories as readonly string[]).includes(cat)
      ).length;
      const sharedTags = candidate.tags.filter((tag) =>
        entry.tags.includes(tag)
      ).length;
      return { candidate, score: sharedCategories * 2 + sharedTags };
    })
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date))
    .slice(0, 2)
    .map((item) => item.candidate);

  return {
    slug,
    title: entry.title,
    date: entry.date,
    updatedAt: entry.updatedAt ?? null,
    summary: entry.summary,
    author: entry.author,
    coverImage: entry.coverImage ?? null,
    categories: [...entry.categories] as BlogCategory[],
    tags: [...entry.tags],
    readingTimeMinutes: calculateReadingTime(rawMdx),
    seoTitle: entry.seoTitle || null,
    seoDescription: entry.seoDescription || null,
    isDemo: entry.isDemo,
    content: rawMdx,
    headings: extractHeadingsFromMdx(rawMdx),
    relatedPosts,
    previousPost: olderPost ? { slug: olderPost.slug, title: olderPost.title } : null,
    nextPost: newerPost ? { slug: newerPost.slug, title: newerPost.title } : null,
  };
});

// ============================================================================
// 2. PROYECTOS OPEN SOURCE
// ============================================================================

export const getAllProjects = cache(async (): Promise<OpenSourceProject[]> => {
  const reader = getReader();
  const [projectEntries, allPosts] = await Promise.all([
    reader.collections.proyectos.all(),
    getAllPosts(),
  ]);

  const postMap = new Map(allPosts.map((post) => [post.slug, post.title]));

  const projects: OpenSourceProject[] = projectEntries.map(({ slug, entry }) => {
    const relatedPosts = entry.relatedPosts
      .filter((postSlug): postSlug is string => Boolean(postSlug && postMap.has(postSlug)))
      .map((postSlug) => ({
        slug: postSlug,
        title: postMap.get(postSlug)!,
      }));

    return {
      slug,
      name: entry.name,
      description: entry.description,
      image: entry.image ?? null,
      status: entry.status as ProjectStatus,
      featured: entry.featured,
      technologies: [...entry.technologies],
      github: entry.github || null,
      demo: entry.demo || null,
      relatedPosts,
      instagramSeries: entry.instagramSeries || null,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt ?? null,
      isDemo: entry.isDemo,
    };
  });

  // Ordenar del más reciente al más antiguo según última actualización o fecha de creación
  return projects.sort((a, b) =>
    (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt)
  );
});

export const getFeaturedProjects = cache(
  async (limit = 3): Promise<OpenSourceProject[]> => {
    const allProjects = await getAllProjects();
    return allProjects.filter((p) => p.featured).slice(0, limit);
  }
);

// ============================================================================
// 3. SISTEMA DE EVENTOS
// ============================================================================

export const getAllEvents = cache(async (): Promise<ForjaEventSummary[]> => {
  const reader = getReader();
  const entries = await reader.collections.eventos.all();

  return entries.map(({ slug, entry }) => ({
    slug,
    name: entry.name,
    date: entry.date,
    location: entry.location,
    eventType: entry.eventType,
    status: entry.status,
    isUpcoming: isFutureOrTodayDate(entry.date),
    summary: entry.summary,
    image: entry.image ?? null,
    isDemo: entry.isDemo,
  }));
});

/**
 * Divide y ordena cronológicamente los eventos según las reglas de negocio:
 * - Próximos (`upcoming`): ordenados desde el más cercano al más lejano.
 * - Pasados (`past`): ordenados desde el más reciente al más antiguo.
 */
export const getSplitEvents = cache(
  async (): Promise<{
    upcoming: ForjaEventSummary[];
    past: ForjaEventSummary[];
  }> => {
    const events = await getAllEvents();

    const upcoming = events
      .filter((event) => event.isUpcoming)
      .sort((a, b) => a.date.localeCompare(b.date));

    const past = events
      .filter((event) => !event.isUpcoming)
      .sort((a, b) => b.date.localeCompare(a.date));

    return { upcoming, past };
  }
);

export const getNextUpcomingEvent = cache(
  async (): Promise<ForjaEventSummary | null> => {
    const { upcoming } = await getSplitEvents();
    return upcoming[0] ?? null;
  }
);

export const getEventBySlug = cache(
  async (slug: string): Promise<ForjaEvent | null> => {
    const reader = getReader();
    const entry = await reader.collections.eventos.read(slug);

    if (!entry) return null;

    const [rawMdx, allProjects] = await Promise.all([
      entry.content(),
      getAllProjects(),
    ]);

    const projectMap = new Map(allProjects.map((project) => [project.slug, project]));
    const relatedProjects = entry.relatedProjects
      .filter((projSlug): projSlug is string => Boolean(projSlug && projectMap.has(projSlug)))
      .map((projSlug) => projectMap.get(projSlug)!);

    const gallery = entry.gallery
      .filter((item): item is { image: string; alt: string } => Boolean(item.image))
      .map((item) => ({
        image: item.image,
        alt: item.alt,
      }));

    return {
      slug,
      name: entry.name,
      date: entry.date,
      location: entry.location,
      eventType: entry.eventType,
      status: entry.status,
      isUpcoming: isFutureOrTodayDate(entry.date),
      summary: entry.summary,
      image: entry.image ?? null,
      isDemo: entry.isDemo,
      content: rawMdx,
      learnings: [...entry.learnings],
      gallery,
      externalLinks: entry.externalLinks.map((link) => ({
        label: link.label,
        url: link.url,
      })),
      relatedProjects,
      participants: [...entry.participants],
    };
  }
);

// ============================================================================
// 4. EQUIPO DE FORJA DIGITAL
// ============================================================================

export const getAllTeamMembers = cache(async (): Promise<TeamMember[]> => {
  const reader = getReader();
  const entries = await reader.collections.equipo.all();

  const members: TeamMember[] = entries.map(({ slug, entry }) => ({
    slug,
    name: entry.name,
    role: entry.role,
    order: entry.order,
    photo: entry.photo || null,
    bio: entry.bio,
    specialties: [...entry.specialties],
    technologies: [...entry.technologies],
    github: entry.github || null,
    instagram: entry.instagram || null,
    tiktok: entry.tiktok || null,
    additionalLinks: entry.additionalLinks.map((link) => ({
      label: link.label,
      url: link.url,
    })),
    isDemo: entry.isDemo,
  }));

  return members.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
});
