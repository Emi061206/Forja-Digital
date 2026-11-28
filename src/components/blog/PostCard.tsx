import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPostSummary } from "@/types/content";
import { formatDateEs } from "@/lib/utils/format";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface PostCardProps {
  post: BlogPostSummary;
}

/**
 * Tarjeta editorial reutilizable tanto en el listado `/blog` como en la
 * sección de últimas publicaciones de la página de inicio y artículos relacionados.
 */
export function PostCard({ post }: PostCardProps) {
  return (
    <Card
      interactive
      className="group flex h-full flex-col overflow-hidden p-0"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden border-b border-forja-border bg-forja-black"
        aria-label={`Leer artículo: ${post.title}`}
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={`Portada de ${post.title}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-circuit-grid font-mono text-xs text-forja-muted">
            {"// forja-digital :: blog"}
          </div>
        )}

        {post.isDemo && (
          <span className="absolute top-3 right-3 rounded-md border border-amber-500/40 bg-forja-black/90 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300">
            Demo
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3">
          {/* Categorías */}
          {post.categories.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.categories.slice(0, 3).map((category) => (
                <Badge key={category} variant="neon">
                  {category}
                </Badge>
              ))}
            </div>
          )}

          {/* Título */}
          <h3 className="text-lg font-bold leading-snug tracking-tight text-forja-white transition-colors group-hover:text-forja-neon">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          {/* Resumen */}
          <p className="line-clamp-3 text-sm leading-relaxed text-forja-muted">
            {post.summary}
          </p>
        </div>

        {/* Pie de metadatos y enlace */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-forja-border/70 pt-4 text-xs text-forja-muted">
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-forja-neon/80" aria-hidden="true" />
              <time dateTime={post.date}>{formatDateEs(post.date, "medium")}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-forja-neon/80" aria-hidden="true" />
              <span>{post.readingTimeMinutes} min</span>
            </span>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-forja-neon transition-transform group-hover:translate-x-0.5"
          >
            <span>Leer</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
