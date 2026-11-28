import { ArrowRight, Code2 } from "lucide-react";
import type { OpenSourceProject } from "@/types/content";
import { ProjectCard } from "@/components/proyectos/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface FeaturedProjectsSectionProps {
  projects: OpenSourceProject[];
}

/**
 * Sección 5: Muestra los proyectos open source destacados o "Muy pronto..."
 * cuando aún no se han publicado proyectos en el catálogo.
 */
export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-10">
        <SectionHeader
          eyebrow="código abierto"
          title="Proyectos destacados"
          description="Herramientas, plataformas y experimentos abiertos desarrollados desde Forja Digital."
          action={
            <ButtonLink href="/proyectos" variant="secondary" size="sm">
              <span>Ver sección de proyectos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        ) : (
          <Card className="flex items-center gap-4 border-forja-neon/25 p-8">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forja-neon/30 bg-forja-neon/10 text-forja-neon">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-mono text-lg font-bold text-forja-neon">
                Muy pronto...
              </h3>
              <p className="mt-1 text-sm text-forja-muted">
                Estamos preparando nuestros primeros repositorios y proyectos públicos.
              </p>
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
