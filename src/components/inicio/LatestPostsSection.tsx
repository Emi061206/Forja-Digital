import { ArrowRight } from "lucide-react";
import type { BlogPostSummary } from "@/types/content";
import { PostCard } from "@/components/blog/PostCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface LatestPostsSectionProps {
  posts: BlogPostSummary[];
}

/**
 * Sección 3: Muestra dinámicamente las últimas tres publicaciones del blog.
 */
export function LatestPostsSection({ posts }: LatestPostsSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="aprendizaje documentado"
          title="Últimas publicaciones"
          description="Artículos técnicos, tutoriales y apuntes reales de ingeniería que escribimos mientras aprendemos y construimos."
          action={
            <ButtonLink href="/blog" variant="secondary" size="sm">
              <span>Ver todo el blog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
