import type { BlogCategory, ProjectStatus } from "@/config/site";

/**
 * Interfaces de dominio compartidas en toda la aplicación.
 * Mantienen desacoplada la interfaz visual del formato interno de Keystatic.
 */

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  date: string;
  updatedAt: string | null;
  summary: string;
  author: string;
  coverImage: string | null;
  categories: BlogCategory[];
  tags: string[];
  readingTimeMinutes: number;
  seoTitle: string | null;
  seoDescription: string | null;
  isDemo: boolean;
}

export interface BlogPostAdjacent {
  slug: string;
  title: string;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  headings: TocHeading[];
  relatedPosts: BlogPostSummary[];
  previousPost: BlogPostAdjacent | null;
  nextPost: BlogPostAdjacent | null;
}

export interface EventGalleryItem {
  image: string;
  alt: string;
}

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface ForjaEventSummary {
  slug: string;
  name: string;
  date: string;
  location: string;
  eventType: string;
  status: string;
  isUpcoming: boolean;
  summary: string;
  image: string | null;
  isDemo: boolean;
}

export interface ForjaEvent extends ForjaEventSummary {
  content: string;
  learnings: string[];
  gallery: EventGalleryItem[];
  externalLinks: ExternalLinkItem[];
  relatedProjects: OpenSourceProject[];
  participants: string[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  order: number;
  photo: string | null;
  bio: string;
  specialties: string[];
  technologies: string[];
  github: string | null;
  instagram: string | null;
  tiktok: string | null;
  additionalLinks: ExternalLinkItem[];
  isDemo: boolean;
}

export interface RelatedPostRef {
  slug: string;
  title: string;
}

export interface OpenSourceProject {
  slug: string;
  name: string;
  description: string;
  image: string | null;
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  github: string | null;
  demo: string | null;
  relatedPosts: RelatedPostRef[];
  instagramSeries: string | null;
  createdAt: string;
  updatedAt: string | null;
  isDemo: boolean;
}
