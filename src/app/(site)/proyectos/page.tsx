import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProjectsExplorer } from "@/components/proyectos/ProjectsExplorer";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Proyectos Open Source",
  description:
    "Portafolio técnico y proyectos de código abierto desarrollados por Forja Digital: herramientas web, plantillas educativas y experimentos documentados.",
  alternates: {
    canonical: `${siteConfig.url}/proyectos`,
  },
  openGraph: {
    title: `Proyectos Open Source | ${siteConfig.name}`,
    description:
      "Conoce los proyectos de código abierto, tecnologías y repositorios en desarrollo de Forja Digital.",
    url: `${siteConfig.url}/proyectos`,
    type: "website",
  },
};

export default async function ProyectosPage() {
  const projects = await getAllProjects();

  return (
    <section className="py-12 sm:py-16">
      <Container className="space-y-10">
        <div>
          <Breadcrumbs items={[{ label: "Proyectos" }]} />

          <header className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium tracking-wider text-forja-neon uppercase">
              <span className="text-forja-muted" aria-hidden="true">
                {"// "}
              </span>
              ingeniería abierta
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-forja-white sm:text-4xl">
              Proyectos y código abierto
            </h1>
            <p className="text-base leading-relaxed text-forja-muted sm:text-lg">
              Aprendemos construyendo soluciones reales. Aquí documentamos el estado
              actual de nuestras aplicaciones, herramientas educativas y experimentos
              técnicos junto con sus artículos relacionados.
            </p>
          </header>
        </div>

        <ProjectsExplorer projects={projects} />
      </Container>
    </section>
  );
}
