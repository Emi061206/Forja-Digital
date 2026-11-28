import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Calendar, Clock, Wrench } from "lucide-react";
import type { OpenSourceProject } from "@/types/content";
import { formatDateEs } from "@/lib/utils/format";
import { ProjectStatusBadge } from "@/components/proyectos/ProjectStatusBadge";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { GitHubIcon, InstagramIcon } from "@/components/ui/BrandIcons";

interface ProjectCardProps {
  project: OpenSourceProject;
  compact?: boolean;
}

/**
 * Tarjeta reutilizable de proyecto Open Source.
 * Si el proyecto aún no tiene URL de repositorio ni de demo, muestra una etiqueta
 * honesta indicando que los enlaces públicos están en desarrollo, sin inventar URLs.
 */
export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const hasPublicRepoOrDemo = Boolean(project.github || project.demo);

  return (
    <Card
      id={compact ? undefined : project.slug}
      interactive
      className="flex h-full scroll-mt-24 flex-col overflow-hidden p-0"
    >
      {/* Imagen o captura del proyecto */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-forja-border bg-forja-black">
        {project.image ? (
          <Image
            src={project.image}
            alt={`Captura del proyecto ${project.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-circuit-grid font-mono text-xs text-forja-muted">
            {"// forja-digital :: open-source"}
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <ProjectStatusBadge status={project.status} />
        </div>

        {project.isDemo && (
          <span className="absolute top-3 right-3 rounded-md border border-amber-500/40 bg-forja-black/90 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-300">
            Demo
          </span>
        )}
      </div>

      {/* Cuerpo de datos */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-forja-white sm:text-xl">
              {project.name}
            </h3>

            {!compact && (
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-forja-muted">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-forja-neon/80" aria-hidden="true" />
                  Creado: {formatDateEs(project.createdAt, "medium")}
                </span>
                {project.updatedAt && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-forja-neon/80" aria-hidden="true" />
                    Actualizado: {formatDateEs(project.updatedAt, "medium")}
                  </span>
                )}
              </div>
            )}
          </div>

          <p
            className={
              compact
                ? "line-clamp-3 text-sm leading-relaxed text-forja-muted"
                : "text-sm leading-relaxed text-zinc-300"
            }
          >
            {project.description}
          </p>

          {/* Tecnologías */}
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="muted">
                  {tech}
                </Badge>
              ))}
            </div>
          )}

          {/* Artículos relacionados (vista completa) */}
          {!compact && project.relatedPosts.length > 0 && (
            <div className="space-y-1.5 rounded-lg border border-forja-border/80 bg-forja-black/60 p-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-forja-muted">
                <BookOpen className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
                Artículos relacionados:
              </span>
              <ul className="space-y-1 text-xs">
                {project.relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-forja-white underline-offset-4 hover:text-forja-neon hover:underline"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Acciones de repositorio, demo, serie de Instagram o aviso honesto de desarrollo */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-forja-border/70 pt-4">
          {project.github && (
            <ButtonLink href={project.github} external variant="secondary" size="sm">
              <GitHubIcon className="h-4 w-4 text-forja-neon" />
              <span>Repositorio</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}

          {project.demo && (
            <ButtonLink href={project.demo} external variant="outline" size="sm">
              <span>Demo / Docs</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          )}

          {!hasPublicRepoOrDemo && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-forja-border bg-forja-black px-3 py-1.5 font-mono text-xs text-forja-muted">
              <Wrench className="h-3.5 w-3.5 text-forja-neon" aria-hidden="true" />
              Repositorio público en desarrollo
            </span>
          )}

          {!compact && project.instagramSeries && (
            <a
              href={project.instagramSeries}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs text-forja-muted transition-colors hover:text-forja-neon"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-forja-neon" />
              <span>Serie en Instagram</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
